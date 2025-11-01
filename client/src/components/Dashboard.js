import React, { useMemo } from 'react';
import MetricCard from './MetricCard';
import WorkersChart from './WorkersChart';
import ExpenditureChart from './ExpenditureChart';
import PersonDaysChart from './PersonDaysChart';

const Dashboard = ({ data, state, district }) => {
  const records = (data && data.records) ? data.records : [];

  // Calculate summary metrics
  const summary = useMemo(() => {
    if (!records.length) return null;

    const totalWorkers = records.reduce((sum, record) => sum + (record.totalWorkers || 0), 0);
    const totalPersonDays = records.reduce((sum, record) => sum + (record.personDays || 0), 0);
    const totalExpenditure = records.reduce((sum, record) => sum + (record.expenditure || 0), 0);
    const totalWorks = records.reduce((sum, record) => sum + (record.worksCompleted || 0), 0);

    // Calculate averages
    const avgWorkers = Math.round(totalWorkers / records.length);
    const avgPersonDays = Math.round(totalPersonDays / records.length);
    const avgExpenditure = Math.round(totalExpenditure / records.length);

    // Calculate trend (compare last month with first month)
    const firstMonth = records[0];
    const lastMonth = records[records.length - 1];
    
    const workerTrend = lastMonth.totalWorkers > firstMonth.totalWorkers ? 'up' : 'down';
    const personDaysTrend = lastMonth.personDays > firstMonth.personDays ? 'up' : 'down';
    const expenditureTrend = lastMonth.expenditure > firstMonth.expenditure ? 'up' : 'down';

    return {
      totalWorkers,
      totalPersonDays,
      totalExpenditure,
      totalWorks,
      avgWorkers,
      avgPersonDays,
      avgExpenditure,
      workerTrend,
      personDaysTrend,
      expenditureTrend,
      state: state || data?.state || 'Unknown',
      district: district || data?.district || 'Unknown'
    };
  }, [records, data, state, district]);

  if (!summary) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500">No data available for the selected location.</p>
      </div>
    );
  }

  // Format currency
  const formatCurrency = (amount) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    } else {
      return `₹${amount.toLocaleString()}`;
    }
  };

  // Format numbers
  const formatNumber = (num) => {
    if (num >= 100000) {
      return `${(num / 100000).toFixed(1)} L`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)} K`;
    }
    return num.toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header with location info */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {summary.state} - {summary.district}
        </h2>
        <p className="text-gray-600">Monthly Performance Overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon="👥"
          title="Total Workers"
          value={formatNumber(summary.totalWorkers)}
          subtitle={`Avg: ${formatNumber(summary.avgWorkers)}/month`}
          trend={summary.workerTrend}
          color="blue"
        />
        <MetricCard
          icon="📅"
          title="Person Days"
          value={formatNumber(summary.totalPersonDays)}
          subtitle={`Avg: ${formatNumber(summary.avgPersonDays)}/month`}
          trend={summary.personDaysTrend}
          color="green"
        />
        <MetricCard
          icon="💰"
          title="Money Spent"
          value={formatCurrency(summary.totalExpenditure)}
          subtitle={`Avg: ${formatCurrency(summary.avgExpenditure)}/month`}
          trend={summary.expenditureTrend}
          color="purple"
        />
        <MetricCard
          icon="🏗️"
          title="Works Completed"
          value={summary.totalWorks}
          subtitle="Total projects"
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workers Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">👥</span>
            People Worked (Monthly)
          </h3>
          <WorkersChart data={records} />
        </div>

        {/* Person Days Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">📅</span>
            Work Days (Monthly)
          </h3>
          <PersonDaysChart data={records} />
        </div>

        {/* Expenditure Chart - Full Width */}
        <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">💰</span>
            Money Spent (Monthly)
          </h3>
          <ExpenditureChart data={records} />
        </div>
      </div>

      {/* Monthly Table */}
      <div className="bg-white rounded-lg shadow-md p-6 overflow-x-auto">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Monthly Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Month</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Workers</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Person Days</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Expenditure</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Works</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-800">{record.month}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{formatNumber(record.totalWorkers || 0)}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{formatNumber(record.personDays || 0)}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{formatCurrency(record.expenditure || 0)}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{record.worksCompleted || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
