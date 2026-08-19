import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { OverviewScreen } from './components/OverviewScreen';
import { SafetyScreen } from './components/SafetyScreen';
import { FreedomScreen } from './components/FreedomScreen';
import { LegacyScreen } from './components/LegacyScreen';

// Modals
import { EmergencyFundModal } from './components/Modals/EmergencyFundModal';
import { InsuranceModal } from './components/Modals/InsuranceModal';
import { CashFlowModal } from './components/Modals/CashFlowModal';
import { DebtModal } from './components/Modals/DebtModal';
import { LegalModal } from './components/Modals/LegalModal';
import { FirstPrinciplesModal } from './components/Modals/FirstPrinciplesModal';
import { UserGuideModal } from './components/Modals/UserGuideModal';
import { NodeDetailModal } from './components/Modals/NodeDetailModal';
import { GateAssessmentModal } from './components/Modals/GateAssessmentModal';
import { TestOutModal } from './components/Modals/TestOutModal';
import { AuthModal } from './components/Modals/AuthModal';
import { UserProfileModal } from './components/Modals/UserProfileModal';
import { FinancialDataInputModal } from './components/Modals/FinancialDataInputModal';
import { InflationShieldModal } from './components/Modals/InflationShieldModal';
import { RetirementAnnuityModal } from './components/Modals/RetirementAnnuityModal';
import { LegacyEducationModal } from './components/Modals/LegacyEducationModal';
import { UserNodeStore } from './store/userNodeStore';

// Initial Data
import {
  initialFinancialNodes,
  initialEmergencyFund,
  initialInsurances,
  initialCashFlow,
  initialDebt,
  initialLegalStatus,
  initialFIREState,
  initialPassiveIncomeStreams,
  initialAssetAllocation,
  initialNetWorthMilestones,
  initialInflationHedges,
  initialAnnuityPlan,
  initialEducationLegacy,
  initialTransactions,
} from './data/initialData';

import {
  ScreenType,
  Language,
  Currency,
  FinancialNode,
  EmergencyFundData,
  CashFlowData,
  FIRECalculatorState,
  LegacySubTab,
  SafetySubTab,
  FreedomSubTab,
} from './types';

export default function App() {
  // Navigation & Preferences State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('overview');
  const [safetySubTab, setSafetySubTab] = useState<SafetySubTab>('emergency');
  const [freedomSubTab, setFreedomSubTab] = useState<FreedomSubTab>('fire');
  const [legacySubTab, setLegacySubTab] = useState<LegacySubTab>('growth');
  const [navTimestamp, setNavTimestamp] = useState<number>(Date.now());
  const [language, setLanguage] = useState<Language>('vi');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (screen: ScreenType, subTab?: any) => {
    setCurrentScreen(screen);
    if (subTab) {
      if (screen === 'safety') setSafetySubTab(subTab);
      else if (screen === 'freedom') setFreedomSubTab(subTab);
      else if (screen === 'legacy') setLegacySubTab(subTab);
    }
    setNavTimestamp(Date.now());
  };

  // Financial Data State
  const [nodes, setNodes] = useState(initialFinancialNodes);
  const [emergencyFund, setEmergencyFund] = useState<EmergencyFundData>(initialEmergencyFund);
  const [insurances, setInsurances] = useState(initialInsurances);
  const [cashFlow, setCashFlow] = useState<CashFlowData>(initialCashFlow);
  const [debtData, setDebtData] = useState(initialDebt);
  const [legalData, setLegalData] = useState(initialLegalStatus);
  const [fireState, setFireState] = useState<FIRECalculatorState>(initialFIREState);
  const [passiveStreams, setPassiveStreams] = useState(initialPassiveIncomeStreams);
  const [assetAllocation, setAssetAllocation] = useState(initialAssetAllocation);
  const [milestones, setMilestones] = useState(initialNetWorthMilestones);
  const [inflationHedges, setInflationHedges] = useState(initialInflationHedges);
  const [annuityPlan, setAnnuityPlan] = useState(initialAnnuityPlan);
  const [educationLegacy, setEducationLegacy] = useState(initialEducationLegacy);
  const [transactions, setTransactions] = useState(initialTransactions);

  // Modal States
  const [selectedNode, setSelectedNode] = useState<FinancialNode | null>(null);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);
  const [insuranceModalOpen, setInsuranceModalOpen] = useState(false);
  const [cashFlowModalOpen, setCashFlowModalOpen] = useState(false);
  const [debtModalOpen, setDebtModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [firstPrinciplesModalOpen, setFirstPrinciplesModalOpen] = useState(false);
  const [selectedPrincipleId, setSelectedPrincipleId] = useState<string | undefined>(undefined);
  const [inflationModalOpen, setInflationModalOpen] = useState(false);
  const [annuityModalOpen, setAnnuityModalOpen] = useState(false);
  const [legacyEduModalOpen, setLegacyEduModalOpen] = useState(false);

  // User Guide Modal State
  const [userGuideOpen, setUserGuideOpen] = useState(false);
  const [userGuideTab, setUserGuideTab] = useState<'steps' | 'qa' | 'map'>('steps');

  // Auth & Profile & Financial Data Input Modals State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userProfileModalOpen, setUserProfileModalOpen] = useState(false);
  const [financialInputModalOpen, setFinancialInputModalOpen] = useState(false);

  // Gate & Assessment Modals State
  const [gateAssessmentModalOpen, setGateAssessmentModalOpen] = useState(false);
  const [testOutModalOpen, setTestOutModalOpen] = useState(false);
  const [activeGateNumber, setActiveGateNumber] = useState<1 | 2>(1);
  const [gate1Status, setGate1Status] = useState<'locked' | 'unlocked' | 'completed' | 'skipped'>(
    UserNodeStore.getProgress('emergency-fund').gate1Status
  );

  const handleOpenUserGuide = (tab: 'steps' | 'qa' | 'map' = 'steps') => {
    setUserGuideTab(tab);
    setUserGuideOpen(true);
  };

  const handleOpenGateAssessment = (gateNum: 1 | 2) => {
    setActiveGateNumber(gateNum);
    setGateAssessmentModalOpen(true);
  };

  const handleGateComplete = () => {
    setGate1Status(UserNodeStore.getProgress('emergency-fund').gate1Status);
  };

  const handleOpenPrinciplesModal = (principleId?: string) => {
    setSelectedPrincipleId(principleId);
    setFirstPrinciplesModalOpen(true);
  };

  // Filter nodes if search query is active
  const filteredNodes = nodes.filter((n) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      n.titleVi.toLowerCase().includes(q) ||
      n.titleEn.toLowerCase().includes(q) ||
      n.valueVi.toLowerCase().includes(q) ||
      n.valueEn.toLowerCase().includes(q) ||
      n.descriptionVi.toLowerCase().includes(q) ||
      n.descriptionEn.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#070e1a] text-slate-100 font-sans">
      {/* Left Collapsible Sidebar */}
      <Sidebar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        language={language}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onOpenUserGuide={handleOpenUserGuide}
        onOpenFinancialInputModal={() => setFinancialInputModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#0b1320]">
        {/* Top Navbar */}
        <Navbar
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          language={language}
          onLanguageChange={setLanguage}
          currency={currency}
          onCurrencyChange={setCurrency}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenUserGuide={handleOpenUserGuide}
          onOpenAuthModal={() => setAuthModalOpen(true)}
          onOpenUserProfileModal={() => setUserProfileModalOpen(true)}
          onOpenFinancialInputModal={() => setFinancialInputModalOpen(true)}
        />

        {/* Scrollable Viewport for Active Screen */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Screen 1: Tổng quan Cây Tài Chính */}
            {currentScreen === 'overview' && (
              <OverviewScreen
                nodes={filteredNodes}
                transactions={transactions}
                onSelectNode={setSelectedNode}
                onNavigateScreen={handleNavigate}
                currency={currency}
                language={language}
              />
            )}

            {/* Screen 2: An Toàn Tài Chính & Nền Móng (Roots) */}
            {currentScreen === 'safety' && (
              <SafetyScreen
                emergencyFund={emergencyFund}
                insurances={insurances}
                cashFlow={cashFlow}
                debtData={debtData}
                legalData={legalData}
                onOpenEmergencyModal={() => setEmergencyModalOpen(true)}
                onOpenInsuranceModal={() => setInsuranceModalOpen(true)}
                onOpenCashFlowModal={() => setCashFlowModalOpen(true)}
                onOpenDebtModal={() => setDebtModalOpen(true)}
                onOpenLegalModal={() => setLegalModalOpen(true)}
                currency={currency}
                language={language}
                initialSubTab={safetySubTab}
                navTimestamp={navTimestamp}
              />
            )}

            {/* Screen 3: Tự Do Tài Chính & Tăng Trưởng (Trunk / FIRE) */}
            {currentScreen === 'freedom' && (
              <FreedomScreen
                fireState={fireState}
                onUpdateFireState={setFireState}
                passiveStreams={passiveStreams}
                assetAllocation={assetAllocation}
                currency={currency}
                language={language}
                isGate1Locked={gate1Status === 'locked'}
                onOpenGate1={() => handleOpenGateAssessment(1)}
                initialSubTab={freedomSubTab}
                navTimestamp={navTimestamp}
              />
            )}

            {/* Screen 4: Bền Vững & Di Sản Tài Chính (Canopy / Legacy) */}
            {currentScreen === 'legacy' && (
              <LegacyScreen
                milestones={milestones}
                inflationHedges={inflationHedges}
                annuityPlan={annuityPlan}
                educationLegacy={educationLegacy}
                onOpenPrinciplesModal={handleOpenPrinciplesModal}
                onOpenInflationModal={() => setInflationModalOpen(true)}
                onOpenAnnuityModal={() => setAnnuityModalOpen(true)}
                onOpenLegacyEduModal={() => setLegacyEduModalOpen(true)}
                currency={currency}
                language={language}
                initialSubTab={legacySubTab}
                navTimestamp={navTimestamp}
              />
            )}
          </div>
        </main>
      </div>

      {/* Floating Action Buttons for Gate 1 Assessment & Test-out (Vượt Vũ Môn) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => handleOpenGateAssessment(1)}
          className="px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold shadow-2xl gold-glow flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
        >
          <span>🛡️</span>
          <span>Gate 1 Assessment</span>
          {gate1Status === 'completed' && <span className="text-xs bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">Done</span>}
        </button>

        <button
          onClick={() => setTestOutModalOpen(true)}
          className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-white text-xs font-bold shadow-2xl flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
        >
          <span>⚡</span>
          <span>Vượt Vũ Môn (Test Out)</span>
        </button>
      </div>

      {/* Global Interactive Modals */}
      <NodeDetailModal
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        onNavigateScreen={handleNavigate}
        currency={currency}
        language={language}
      />

      <EmergencyFundModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        data={emergencyFund}
        onUpdate={setEmergencyFund}
        currency={currency}
        language={language}
      />

      <InsuranceModal
        isOpen={insuranceModalOpen}
        onClose={() => setInsuranceModalOpen(false)}
        policies={insurances}
        currency={currency}
        language={language}
      />

      <CashFlowModal
        isOpen={cashFlowModalOpen}
        onClose={() => setCashFlowModalOpen(false)}
        cashFlow={cashFlow}
        onUpdate={setCashFlow}
        currency={currency}
        language={language}
      />

      <DebtModal
        isOpen={debtModalOpen}
        onClose={() => setDebtModalOpen(false)}
        debtData={debtData}
        currency={currency}
        language={language}
      />

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        legalData={legalData}
        language={language}
      />

      <FirstPrinciplesModal
        isOpen={firstPrinciplesModalOpen}
        onClose={() => setFirstPrinciplesModalOpen(false)}
        language={language}
        selectedPrincipleId={selectedPrincipleId}
      />

      <GateAssessmentModal
        isOpen={gateAssessmentModalOpen}
        onClose={() => setGateAssessmentModalOpen(false)}
        gateNumber={activeGateNumber}
        nodeId="emergency-fund"
        language={language}
        onComplete={handleGateComplete}
      />

      <TestOutModal
        isOpen={testOutModalOpen}
        onClose={() => setTestOutModalOpen(false)}
        language={language}
        onTestOutSuccess={handleGateComplete}
      />

      <UserGuideModal
        isOpen={userGuideOpen}
        onClose={() => setUserGuideOpen(false)}
        language={language}
        initialTab={userGuideTab}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => setAuthModalOpen(false)}
      />

      <UserProfileModal
        isOpen={userProfileModalOpen}
        onClose={() => setUserProfileModalOpen(false)}
      />

      <FinancialDataInputModal
        isOpen={financialInputModalOpen}
        onClose={() => setFinancialInputModalOpen(false)}
      />

      <InflationShieldModal
        isOpen={inflationModalOpen}
        onClose={() => setInflationModalOpen(false)}
        items={inflationHedges}
        onUpdate={setInflationHedges}
        currency={currency}
        language={language}
      />

      <RetirementAnnuityModal
        isOpen={annuityModalOpen}
        onClose={() => setAnnuityModalOpen(false)}
        annuityPlan={annuityPlan}
        onUpdate={setAnnuityPlan}
        currency={currency}
        language={language}
      />

      <LegacyEducationModal
        isOpen={legacyEduModalOpen}
        onClose={() => setLegacyEduModalOpen(false)}
        educationLegacy={educationLegacy}
        onUpdate={setEducationLegacy}
        currency={currency}
        language={language}
      />
    </div>
  );
}
