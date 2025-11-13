'use client';

import { Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import ClassFilter, { ClassItem } from '@/components/teacherdashboard/class/ClassFilter';
import { CompletedClassCard } from '@/components/teacherdashboard/class/UnifiedClassCard';

// Mock data - replace with actual data from your API
const classes: ClassItem[] = [
  { id: 1, title: "Mathematics", level: '1 to 1', instructor: "Sarah Johnson", dateLabel: "Oct 5, 2025", duration: "50 min", rating: 4.2, classType: 'Advanced' },
  { id: 2, title: "Science", level: 'Group', instructor: "Michael Brown", dateLabel: "Oct 4, 2025", duration: "60 min", rating: 4.5, classType: 'Intermediate' },
  { id: 3, title: "Physics", level: '1 to 1', instructor: "Emily Davis", dateLabel: "Oct 3, 2025", duration: "45 min", rating: 4.8, classType: 'Expert' },
  { id: 4, title: "Chemistry", level: '1 to 1', instructor: "Robert Wilson", dateLabel: "Oct 2, 2025", duration: "50 min", rating: 4.0, classType: 'Advanced' },
  { id: 5, title: "Biology", level: 'Group', instructor: "Jennifer Lee", dateLabel: "Oct 1, 2025", duration: "55 min", rating: 4.7, classType: 'Beginner' },
  { id: 6, title: "Mathematics", level: '1 to 1', instructor: "David Kim", dateLabel: "Sep 30, 2025", duration: "40 min", rating: 4.9, classType: 'Intermediate' }
];

const CompletedClassesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedClasses, setDisplayedClasses] = useState<ClassItem[]>(classes);

  const filteredClasses = useMemo(() => {
    let result = [...displayedClasses];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(cls => 
        (cls.instructor?.toString().toLowerCase().includes(query) ||
        cls.title.toLowerCase().includes(query) ||
        (cls.dateLabel?.toString().toLowerCase().includes(query) || false))
      );
    }
    
    return result;
  }, [searchQuery, displayedClasses]);

  const handleFilterChange = (filteredClasses: ClassItem[]) => {
    setDisplayedClasses(filteredClasses);
    // Reset search when filters change to avoid confusion
    setSearchQuery('');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="space-y-6">
      {/* Header with search and filter */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex-1 mr-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search classes by title, subject, or teacher..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              aria-label="Search completed classes"
            />
          </div>
        </div>
        <ClassFilter 
          classes={classes}
          onFilterChange={handleFilterChange}
        />
      </div>

      {/* Grid of class cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClasses.length > 0 ? (
          filteredClasses.map((cls) => (
            <CompletedClassCard key={cls.id} {...cls} />
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-gray-500">
            No classes found matching &quot;{searchQuery}&quot;
          </div>
        )}
      </div>
    </div>
  );
};

export default CompletedClassesPage;
