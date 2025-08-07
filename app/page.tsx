import React from 'react';
import ProgressBar from '../components/ProgressBar';
import Card from '../components/Card';
import InfoPopover from '../components/InfoPopover';

async function getProgress() {
  // Placeholder: fetch from /api/progress
  return { percent: 12, next: { title: 'Data Modeling', estMinutes: 35 } };
}

export default async function Dashboard() {
  const progress = await getProgress();
  return (
    <main className="grid md:grid-cols-3 gap-4">
      <section className="md:col-span-3 card">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">Overall Progress</div>
          <InfoPopover text="Progress is calculated from your synced Trailmix items from Trailhead Tracker." />
        </div>
        <div className="mt-3"><ProgressBar value={progress.percent} /></div>
      </section>

      <Card title="What’s Next">
        <div className="text-sm">
          <div className="font-medium">{progress.next.title}</div>
          <div className="text-gray-600">Est. {progress.next.estMinutes} minutes</div>
        </div>
      </Card>

      <Card title="Cadence">
        <div className="text-sm">Stay consistent—this week’s goal: 3 units</div>
      </Card>

      <Card title="Knowledge Checks">
        <div className="text-sm">You have 2 short checks waiting. <a className="text-blue-600 underline" href="/api/quizzes/next">Start</a></div>
      </Card>
    </main>
  );
}
