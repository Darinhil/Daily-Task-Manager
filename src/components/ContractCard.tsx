import { MessageSquare, Phone } from 'lucide-react';
import { ContractItem } from '../types/dashboard';
import { Avatar } from './Avatar';

interface ContractCardProps {
  contract: ContractItem;
  onMessage: (contract: ContractItem) => void;
  onCall: (contract: ContractItem) => void;
}

export function ContractCard({
  contract,
  onMessage,
  onCall,
}: ContractCardProps) {
  const isHighlighted = Boolean(contract.highlighted);

  return (
    <div
      className={`rounded-[18px] border border-[#F2E9DA] bg-white shadow-[0_8px_22px_rgba(29,35,56,0.04)] overflow-hidden flex items-stretch justify-between transition-all duration-200 hover:shadow-[0_12px_26px_rgba(29,35,56,0.08)]`}
    >
      <div className="flex items-center gap-3 px-3.5 py-2.5 min-w-0 flex-1">
        <Avatar
          src={contract.avatar}
          name={contract.name}
          sizeClass="w-9 h-9"
          className="ring-2 ring-[#FFF7E9]"
        />
        <div className="min-w-0">
          <p className="text-[13.5px] font-semibold text-[#1D2338] truncate leading-tight">
            {contract.name}
          </p>
          <p className="text-[11.5px] font-medium text-[#8B8F9E] truncate mt-0.5">
            {contract.role}
          </p>
        </div>
      </div>

      <div
        className={`flex items-center gap-1.5 px-3 py-2 shrink-0 ${
          isHighlighted
            ? 'bg-[#FFBD24] text-[#1D2338]'
            : 'bg-transparent text-[#6E7385]'
        }`}
      >
        <button
          type="button"
          onClick={() => onMessage(contract)}
          aria-label={`Message ${contract.name}`}
          className={`w-7 h-7 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
            isHighlighted
              ? 'hover:bg-black/10 text-[#1D2338]'
              : 'hover:bg-[#F5F6FA] text-[#6E7385] hover:text-[#1D2338]'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => onCall(contract)}
          aria-label={`Call ${contract.name}`}
          className={`w-7 h-7 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
            isHighlighted
              ? 'hover:bg-black/10 text-[#1D2338]'
              : 'hover:bg-[#F5F6FA] text-[#6E7385] hover:text-[#1D2338]'
          }`}
        >
          <Phone className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
