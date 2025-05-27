
import React from 'react';
import { Search, Filter, Calendar, List, Timeline } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ReminderFilter, ViewMode } from '@/types/reminder';
import { cn } from '@/lib/utils';

interface ReminderFiltersProps {
  filter: ReminderFilter;
  onFilterChange: (filter: ReminderFilter) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  categories: string[];
}

const ReminderFilters = ({ 
  filter, 
  onFilterChange, 
  viewMode, 
  onViewModeChange, 
  categories 
}: ReminderFiltersProps) => {
  
  const handleSearchChange = (searchQuery: string) => {
    onFilterChange({ ...filter, searchQuery: searchQuery || undefined });
  };

  const handleCategoryChange = (category: string) => {
    onFilterChange({ ...filter, category: category === 'all' ? undefined : category });
  };

  const handlePriorityChange = (priority: string) => {
    onFilterChange({ 
      ...filter, 
      priority: priority === 'all' ? undefined : priority as 'low' | 'medium' | 'high' 
    });
  };

  const viewModeButtons = [
    { mode: 'list' as ViewMode, icon: List, label: 'Lista' },
    { mode: 'timeline' as ViewMode, icon: Timeline, label: 'Tidslinje' },
    { mode: 'calendar' as ViewMode, icon: Calendar, label: 'Kalender' }
  ];

  return (
    <div className="space-y-4 mb-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Sök påminnelser..."
          value={filter.searchQuery || ''}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <Select value={filter.category || 'all'} onValueChange={handleCategoryChange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alla kategorier</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filter.priority || 'all'} onValueChange={handlePriorityChange}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Prioritet" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Alla</SelectItem>
            <SelectItem value="high">Hög</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Låg</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* View Mode Toggle */}
      <div className="flex gap-1 p-1 bg-gray-100 rounded-lg w-fit">
        {viewModeButtons.map(({ mode, icon: Icon, label }) => (
          <Button
            key={mode}
            variant={viewMode === mode ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewModeChange(mode)}
            className={cn(
              "flex items-center gap-2",
              viewMode === mode ? "bg-white shadow-sm" : "hover:bg-gray-200"
            )}
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ReminderFilters;
