import { Plus } from 'lucide-react';
import { ContractItem } from '../types/dashboard';
import { ContractCard } from './ContractCard';

interface RecentContractsProps {
  contracts: ContractItem[];
  onOpenAdd: () => void;
  onMessage: (contract: ContractItem) => void;
  onCall: (contract: ContractItem) => void;
}

export function RecentContracts({
  contracts,
  onOpenAdd,
  onMessage,
  onCall,
}: RecentContractsProps) {
  return (
    <section aria-label="Recent Contracts" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[16px] font-bold text-[#1D2338] tracking-[-0.01em]">
          Recent Contracts
        </h2>
        <button
          type="button"
          onClick={onOpenAdd}
          aria-label="Add contract"
          className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#E28B17] hover:text-[#C8760B] bg-[#FFF0D4] hover:bg-[#FFE6BA] px-2.5 py-1 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
          <span>Add</span>
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        {contracts.map((contract) => (
          <ContractCard
            key={contract.id}
            contract={contract}
            onMessage={onMessage}
            onCall={onCall}
          />
        ))}
      </div>
    </section>
  );
}
