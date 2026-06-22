import { useCallback, useEffect, useMemo, useState } from 'react';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import StrategyList from './components/StrategyList';
import StrategyForm from './components/StrategyForm';
import ApprovalView from './components/ApprovalView';
import StrategyDetail from './components/StrategyDetail';
import {
  getStrategies,
  getStrategyById,
  initializeStorage,
  saveStrategy,
  updateStrategyStatus,
} from './utils/storage';

const VIEWS = {
  LANDING: 'landing',
  LIST: 'list',
  FORM: 'form',
  APPROVAL: 'approval',
  DETAIL: 'detail',
};

export default function App() {
  const [view, setView] = useState(VIEWS.LANDING);
  const [strategies, setStrategies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [detailSource, setDetailSource] = useState(null);
  const [toast, setToast] = useState(null);

  const refreshStrategies = useCallback(() => {
    setStrategies(getStrategies());
  }, []);

  useEffect(() => {
    initializeStorage();
    refreshStrategies();
  }, [refreshStrategies]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const pendingCount = useMemo(
    () => strategies.filter((s) => s.status === 'Pending Review').length,
    [strategies]
  );

  const goToLanding = () => {
    setView(VIEWS.LANDING);
    setSelectedId(null);
    setDetailSource(null);
    refreshStrategies();
  };

  const goToList = () => {
    setView(VIEWS.LIST);
    setSelectedId(null);
    setDetailSource(null);
    refreshStrategies();
  };

  const goToApproval = () => {
    setView(VIEWS.APPROVAL);
    setSelectedId(null);
    setDetailSource(null);
    refreshStrategies();
  };

  const goToCreate = () => {
    setView(VIEWS.FORM);
  };

  const goToDetail = (id, source) => {
    setSelectedId(id);
    setDetailSource(source);
    setView(VIEWS.DETAIL);
  };

  const handleLandingNavigate = (entry) => {
    if (entry === 'create') goToCreate();
    else if (entry === 'search') goToList();
    else if (entry === 'approve') goToApproval();
  };

  const handleSaveDraft = (strategy) => {
    saveStrategy(strategy);
    refreshStrategies();
    setToast({ type: 'success', message: `Draft saved as ${strategy.id}` });
    goToList();
  };

  const handleSubmit = (strategy) => {
    saveStrategy(strategy);
    refreshStrategies();
    setToast({
      type: 'success',
      message: `Submitted for review as ${strategy.id}`,
    });
    goToList();
  };

  const handleApprove = (id) => {
    updateStrategyStatus(id, 'Running');
    refreshStrategies();
    setToast({ type: 'success', message: 'Strategy approved and set to Running.' });
    goToApproval();
  };

  const handleDeny = (id) => {
    updateStrategyStatus(id, 'Canceled strategy');
    refreshStrategies();
    setToast({ type: 'success', message: 'Strategy denied and marked as Canceled.' });
    goToApproval();
  };

  const handleDetailBack = () => {
    if (detailSource === 'approval') goToApproval();
    else goToList();
  };

  const selectedStrategy = selectedId ? getStrategyById(selectedId) : null;

  const viewConfig = {
    [VIEWS.LANDING]: { title: null, subtitle: null, showHome: false },
    [VIEWS.LIST]: {
      title: 'Search & List',
      subtitle: 'Filter and browse all marketing strategies.',
      showHome: true,
    },
    [VIEWS.FORM]: {
      title: 'Create Strategy',
      subtitle: 'Fill in strategy details. ID is auto-generated on save.',
      showHome: true,
    },
    [VIEWS.APPROVAL]: {
      title: 'Approve Strategy',
      subtitle: 'Review strategies pending approval.',
      showHome: true,
    },
    [VIEWS.DETAIL]: {
      title: 'Strategy Details',
      subtitle: 'Read-only view of strategy configuration.',
      showHome: true,
    },
  };

  const { title, subtitle, showHome } = viewConfig[view];

  return (
    <>
      {toast && (
        <div
          className={`fixed right-4 top-20 z-50 rounded-xl border px-4 py-3 text-sm shadow-xl ${
            toast.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          {toast.message}
        </div>
      )}

      <Layout
        title={title}
        subtitle={subtitle}
        onHome={goToLanding}
        showHome={showHome}
      >
        {view === VIEWS.LANDING && (
          <LandingPage
            onNavigate={handleLandingNavigate}
            pendingCount={pendingCount}
          />
        )}

        {view === VIEWS.LIST && (
          <StrategyList
            strategies={strategies}
            onViewDetail={(id) => goToDetail(id, 'list')}
            onCreateNew={goToCreate}
          />
        )}

        {view === VIEWS.FORM && (
          <StrategyForm
            onSaveDraft={handleSaveDraft}
            onSubmit={handleSubmit}
            onCancel={goToLanding}
          />
        )}

        {view === VIEWS.APPROVAL && (
          <ApprovalView
            strategies={strategies}
            onViewDetail={(id) => goToDetail(id, 'approval')}
          />
        )}

        {view === VIEWS.DETAIL && (
          <StrategyDetail
            strategy={selectedStrategy}
            onBack={handleDetailBack}
            onApprove={handleApprove}
            onDeny={handleDeny}
          />
        )}
      </Layout>
    </>
  );
}
