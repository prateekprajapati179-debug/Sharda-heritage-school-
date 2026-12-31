import React, { useEffect, useState } from 'react';
import { Server } from 'lucide-react';
import { INTEGRATION_CATALOG, checkAssistantStatus } from '../../services/integrations';

export const IntegrationsArchitectureView: React.FC = () => {
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    checkAssistantStatus().then((res) => setAiConfigured(res.configured));
  }, []);

  return (
    <div className="space-y-6">
      <div className="border border-[#E4DFD4] bg-white p-6">
        <div className="flex items-center gap-2 text-[#8C6B21]">
          <Server className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-[0.12em]">
            PRODUCTION ARCHITECTURE READINESS
          </span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
          External Backend Integration Adapters
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#42526B]">
          This ecosystem separates UI modules from storage and external APIs so the school can connect verified cloud services without rewriting screens. No external service below is marked operational unless configured and tested on the server.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {INTEGRATION_CATALOG.map((item) => {
          const isAi = item.id === 'ai-assistant';
          const statusLabel = isAi
            ? aiConfigured === null
              ? 'Checking...'
              : aiConfigured
              ? 'Server Key Detected'
              : 'Not Configured'
            : 'Local Demo Mode';

          return (
            <div key={item.id} className="border border-[#E4DFD4] bg-white p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#8C6B21]">{item.category}</span>
                <span className="font-mono text-[11px] text-[#526071]">{statusLabel}</span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                {item.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#42526B]">
                {item.description}
              </p>
              <div className="mt-4 border-t border-[#F0ECE2] pt-3 text-xs space-y-1">
                <p className="text-[#526071]">
                  <strong>Recommended:</strong> {item.recommendedProviders}
                </p>
                <p className="font-mono text-[11px] text-[#64748B]">
                  Env: {item.envVarsRequired.join(', ')}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
