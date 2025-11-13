'use client';

import { Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import { UpcomingClassCard } from '@/components/teacherdashboard/class/UnifiedClassCard';
import ClassFilter, { ClassItem } from '@/components/teacherdashboard/class/ClassFilter';

const classes: ClassItem[] = [
  { id: 1, time: "Tomorrow, 11:00AM", title: "English", students: 5, level: 'Group', classType: 'Beginner' },
  { id: 2, time: "Tomorrow, 12:00PM", title: "Mathematics", students: 5, level: '1 to 1', classType: 'Intermediate' },
  { id: 3, time: "Tomorrow, 1:00PM", title: "Web Development", students: 5, level: 'Group', classType: 'Advanced' },
  { id: 4, time: "Tomorrow, 2:00PM", title: "App Development", students: 5, level: '1 to 1', classType: 'Expert' },
  { id: 5, time: "Tomorrow, 3:00PM", title: "AI", students: 5, level: 'Group', classType: 'Intermediate' },
  { id: 6, time: "Tomorrow, 4:00PM", title: "Machine Learning", students: 5, level: '1 to 1', classType: 'Advanced' },
  { id: 7, time: "Tomorrow, 5:00PM", title: "English", students: 5, level: 'Group', classType: 'Beginner' },
  { id: 8, time: "Tomorrow, 6:00PM", title: "Machine Learning", students: 5, level: '1 to 1', classType: 'Expert' },
  { id: 9, time: "Tomorrow, 7:00PM", title: "Machine Learning", students: 5, level: 'Group', classType: 'Advanced' },
];

const UpcomingClassesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [displayedClasses, setDisplayedClasses] = useState<ClassItem[]>(classes);

  const filteredClasses = useMemo(() => {
    let result = [...displayedClasses];
    
    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(cls => 
        cls.title.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [searchQuery, displayedClasses]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleFilterChange = (filteredClasses: ClassItem[]) => {
    setDisplayedClasses(filteredClasses);
    // Reset search when filters change to avoid confusion
    setSearchQuery('');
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
              placeholder="Search classes by title..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              aria-label="Search classes"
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
            <UpcomingClassCard key={cls.id} {...cls} />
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

export default UpcomingClassesPage;
