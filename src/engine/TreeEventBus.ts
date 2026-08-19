export type TreeEventType =
  | 'tree_stage_viewed'
  | 'tree_activated'
  | 'tree_layer_tapped'
  | 'tree_canopy_unlocked'
  | 'tree_gap_clicked'
  | 'gate1_shown'
  | 'gate1_skipped'
  | 'gate1_accepted'
  | 'gate2_shown'
  | 'gate2_case_started'
  | 'gate2_passed'
  | 'testout_started'
  | 'testout_passed'
  | 'testout_failed'
  | 'decay_autumn_shown'
  | 'decay_recovered'
  | 'aspirational_shown'
  | 'aspirational_hidden'
  | 'tree_survey_stage_correct'
  | 'isolation_violation';

export interface TreeEventPayload {
  eventName: TreeEventType;
  timestamp: string;
  properties?: Record<string, any>;
}

type EventListener = (payload: TreeEventPayload) => void;

class TreeEventBusImpl {
  private listeners: Map<TreeEventType | '*', Set<EventListener>> = new Map();
  private eventHistory: TreeEventPayload[] = [];

  public emit(eventName: TreeEventType, properties: Record<string, any> = {}): TreeEventPayload {
    const payload: TreeEventPayload = {
      eventName,
      timestamp: new Date().toISOString(),
      properties,
    };

    this.eventHistory.push(payload);
    if (this.eventHistory.length > 100) {
      this.eventHistory.shift(); // Maintain latest 100 events
    }

    // Call specific listeners
    const specificListeners = this.listeners.get(eventName);
    if (specificListeners) {
      specificListeners.forEach((listener) => listener(payload));
    }

    // Call wildcard listeners
    const wildcardListeners = this.listeners.get('*');
    if (wildcardListeners) {
      wildcardListeners.forEach((listener) => listener(payload));
    }

    // Console logging for dev inspection
    if ((import.meta as any).env?.DEV) {
      console.log(`[EVT EventBus] 📡 Event: ${eventName}`, properties);
    }

    return payload;
  }

  public subscribe(eventName: TreeEventType | '*', listener: EventListener): () => void {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName)!.add(listener);

    return () => {
      this.listeners.get(eventName)?.delete(listener);
    };
  }

  public getHistory(): TreeEventPayload[] {
    return [...this.eventHistory];
  }
}

export const TreeEventBus = new TreeEventBusImpl();
