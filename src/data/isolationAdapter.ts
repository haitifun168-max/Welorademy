import { TreeEventBus } from '../engine/TreeEventBus';

/**
 * Data Isolation Adapter
 * Đảm bảo tuân thủ Nguyên Lý Cách Ly Dữ Liệu (Data Isolation Principle).
 * Welorademy chỉ hoạt động trên dữ liệu mô phỏng và UserNodeState.
 * Mọi hành vi cố tình truy vấn trực tiếp WeloraOS Ledger thực tế sẽ bị ngăn chặn và ghi nhận sự kiện P0.
 */
export class DataIsolationAdapter {
  /**
   * Kiểm tra và ngăn chặn các truy vấn trực tiếp tới Ledger thực tế
   */
  public static validateQuery(targetSystem: string): boolean {
    if (targetSystem.toLowerCase().includes('ledger') || targetSystem.toLowerCase().includes('weloraos_core')) {
      // Trigger P0 Isolation Violation Event
      TreeEventBus.emit('isolation_violation', {
        targetSystem,
        severity: 'P0_BLOCKER',
        reason: 'Violated Data Isolation Principle: Direct query to WeloraOS Ledger blocked.',
      });
      console.error(
        `🚨 [SECURITY ALERT] Data Isolation Violation! Direct query to ${targetSystem} blocked by DataIsolationAdapter.`
      );
      return false; // Block query
    }
    return true; // Allowed isolated query
  }
}

export function checkIsolationBoundary(params: { mode: string; target: string }): boolean {
  if (params.target.toLowerCase().includes('ledger')) {
    return DataIsolationAdapter.validateQuery(params.target);
  }
  return true;
}

export function sanitizeForSimulation<T extends Record<string, any>>(data: T): T & { isSimulated: boolean } {
  return {
    ...data,
    isSimulated: true,
  };
}
