import React from 'react';
import Card from '../../components/Card';

export default function CareerPage() {
  return (
    <main className="grid md:grid-cols-2 gap-4">
      <Card title="Choose a Niche">
        <ul className="list-disc pl-5 text-sm space-y-1">
          <li>Healthcare — PHI workflows, HIPAA compliance</li>
          <li>Pharma — GxP validation, audits, DR/BCP</li>
          <li>Financial Services — KYC, auditability, encryption</li>
        </ul>
      </Card>
      <Card title="Branding & Profile">
        <p className="text-sm">Download templates for resume bullets and LinkedIn headlines.</p>
      </Card>
      <Card title="Interview Prep">
        <p className="text-sm">Book a mock interview and review scenario banks.</p>
      </Card>
    </main>
  );
}
