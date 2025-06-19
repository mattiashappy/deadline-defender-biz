
import React, { useState } from 'react';
import { Plus, Building2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';

export interface Company {
  id: string;
  name: string;
  orgNumber: string;
}

interface CompanySelectorProps {
  selectedCompanies: string[];
  onSelectionChange: (companies: string[]) => void;
}

const mockCompanies: Company[] = [
  { id: '1', name: 'Mitt Företag AB', orgNumber: '556123-4567' },
  { id: '2', name: 'Startup Innovation HB', orgNumber: '969876-5432' },
  { id: '3', name: 'Konsult & Partner AB', orgNumber: '556789-0123' },
  { id: '4', name: 'Digital Solutions AB', orgNumber: '556456-7890' },
  { id: '5', name: 'Nordic Trade HB', orgNumber: '969654-3210' },
];

const CompanySelector = ({ selectedCompanies, onSelectionChange }: CompanySelectorProps) => {
  const [companies] = useState<Company[]>(mockCompanies);
  const [isOpen, setIsOpen] = useState(false);

  const handleCompanyToggle = (companyId: string) => {
    const newSelection = selectedCompanies.includes(companyId)
      ? selectedCompanies.filter(id => id !== companyId)
      : [...selectedCompanies, companyId];
    
    onSelectionChange(newSelection);
  };

  const handleSelectAll = () => {
    if (selectedCompanies.length === companies.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(companies.map(c => c.id));
    }
  };

  const getButtonText = () => {
    if (selectedCompanies.length === 0) return 'Alla bolag';
    if (selectedCompanies.length === 1) {
      const company = companies.find(c => c.id === selectedCompanies[0]);
      return company?.name || 'Bolag';
    }
    if (selectedCompanies.length === companies.length) return 'Alla bolag';
    return `${selectedCompanies.length} bolag`;
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Building2 className="h-4 w-4" />
          {getButtonText()}
          <Plus className="h-3 w-3" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="start">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Välj bolag</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSelectAll}
              className="text-xs"
            >
              {selectedCompanies.length === companies.length ? 'Avmarkera alla' : 'Markera alla'}
            </Button>
          </div>
          
          <div className="space-y-2">
            {companies.map((company) => (
              <div
                key={company.id}
                className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-50 cursor-pointer"
                onClick={() => handleCompanyToggle(company.id)}
              >
                <Checkbox
                  checked={selectedCompanies.includes(company.id)}
                  onChange={() => handleCompanyToggle(company.id)}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {company.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    Org.nr: {company.orgNumber}
                  </p>
                </div>
                {selectedCompanies.includes(company.id) && (
                  <Check className="h-4 w-4 text-green-600" />
                )}
              </div>
            ))}
          </div>

          <div className="pt-2 border-t">
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2"
              onClick={() => {
                // Here you would open a dialog to add a new company
                console.log('Add new company');
              }}
            >
              <Plus className="h-4 w-4" />
              Lägg till nytt bolag
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default CompanySelector;
