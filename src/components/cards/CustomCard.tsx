import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// ===================================================================
// Types and Interfaces
// ===================================================================

export type CardVariant = 'default' | 'homework' | 'course' | 'achievement' | 'simple';
export type CardSize = 'sm' | 'md' | 'lg' | 'xl';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Badge {
  text: string;
  icon?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  variant?: 'solid' | 'outline' | 'gradient';
}

export interface CardAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  icon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
}

export interface CardImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface CardMetadata {
  label: string;
  value: string | number;
  icon?: string | React.ReactNode;
  color?: string;
}

export interface CustomCardProps {
  // Content
  title: string;
  subtitle?: string;
  description?: string;
  
  // Visual
  variant?: CardVariant;
  size?: CardSize;
  bgColor?: string;
  headerImage?: CardImage;
  icon?: CardImage;
  
  // Badges & Tags
  badges?: Badge[];
  topLeftBadge?: Badge;
  topRightBadge?: Badge;
  
  // Metadata
  metadata?: CardMetadata[];
  
  // Status
  status?: {
    label: string;
    color: 'pending' | 'in-progress' | 'completed' | 'graded';
  };
  
  // Actions
  actions?: CardAction[];
  onCardClick?: () => void;
  
  // Additional features
  rating?: number;
  progress?: number;
  completedCount?: string | number;
  difficulty?: {
    level: DifficultyLevel;
    label: string;
  };
  
  // Styling
  className?: string;
  hoverable?: boolean;
  animated?: boolean;
  
  // Loading
  loading?: boolean;
}

// ===================================================================
// Configuration Objects
// ===================================================================

const DIFFICULTY_CONFIG = {
  beginner: {
    icon: '🌱',
    style: 'bg-green-100 text-green-800',
    gradient: 'from-green-50 to-green-100',
  },
  intermediate: {
    icon: '📈',
    style: 'bg-yellow-100 text-yellow-800',
    gradient: 'from-yellow-50 to-yellow-100',
  },
  advanced: {
    icon: '🚀',
    style: 'bg-orange-100 text-orange-800',
    gradient: 'from-orange-50 to-orange-100',
  },
  expert: {
    icon: '⚡',
    style: 'bg-red-100 text-red-800',
    gradient: 'from-red-50 to-red-100',
  },
};

const STATUS_CONFIG = {
  pending: {
    style: 'bg-orange-100 text-orange-800',
    icon: '⏳',
  },
  'in-progress': {
    style: 'bg-blue-100 text-blue-800',
    icon: '📝',
  },
  completed: {
    style: 'bg-purple-100 text-purple-800',
    icon: '✅',
  },
  graded: {
    style: 'bg-green-100 text-green-800',
    icon: '🎯',
  },
};

const BADGE_COLORS = {
  primary: 'bg-blue-500 text-white',
  secondary: 'bg-gray-500 text-white',
  success: 'bg-green-500 text-white',
  warning: 'bg-yellow-500 text-white',
  danger: 'bg-red-500 text-white',
  info: 'bg-cyan-500 text-white',
};

const SIZE_CONFIG = {
  sm: {
    card: 'max-w-sm',
    header: 'h-24',
    icon: 'w-10 h-10',
    iconSize: 20,
    padding: 'p-3',
    title: 'text-sm',
    subtitle: 'text-xs',
  },
  md: {
    card: 'max-w-md',
    header: 'h-32',
    icon: 'w-14 h-14',
    iconSize: 24,
    padding: 'p-4',
    title: 'text-base',
    subtitle: 'text-xs',
  },
  lg: {
    card: 'max-w-lg',
    header: 'h-40',
    icon: 'w-16 h-16',
    iconSize: 28,
    padding: 'p-5',
    title: 'text-lg',
    subtitle: 'text-sm',
  },
  xl: {
    card: 'max-w-xl',
    header: 'h-48',
    icon: 'w-20 h-20',
    iconSize: 32,
    padding: 'p-6',
    title: 'text-xl',
    subtitle: 'text-base',
  },
};

// ===================================================================
// Helper Functions
// ===================================================================

const formatNumber = (num: string | number): string => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// ===================================================================
// Sub-components
// ===================================================================

const CardHeader: React.FC<{
  bgColor?: string;
  icon?: CardImage;
  topLeftBadge?: Badge;
  topRightBadge?: Badge;
  rating?: number;
  size: CardSize;
  animated?: boolean;
}> = ({ bgColor, icon, topLeftBadge, topRightBadge, rating, size, animated }) => {
  const sizeConfig = SIZE_CONFIG[size];

  return (
    <div className={`relative ${sizeConfig.header} ${bgColor || 'bg-gradient-to-br from-blue-500 to-purple-600'} overflow-hidden`}>
      {/* Animated gradient overlay */}
      {animated && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
      )}

      {/* Floating icon */}
      {icon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`relative ${sizeConfig.icon} bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-lg border border-white/30 shadow-lg transform group-hover:scale-105 transition-transform duration-300`}>
            <div className="absolute inset-0 bg-white/10 rounded-xl"></div>
            <Image
              src={icon.src}
              alt={icon.alt}
              width={icon.width || sizeConfig.iconSize}
              height={icon.height || sizeConfig.iconSize}
              className="relative z-10 drop-shadow-lg filter brightness-110"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Top-right badge (rating or custom) */}
      {(topRightBadge || rating) && (
        <div className="absolute top-3 right-3  py-1 bg-white/95 backdrop-blur-sm rounded-lg inline-flex items-center gap-1 shadow-lg border border-white/20">
          {rating ? (
            <>
              <span className="text-yellow-500 text-xs">⭐</span>
              <span className="text-zinc-800 text-xs font-bold">{rating}</span>
            </>
          ) : topRightBadge ? (
            <>
              {topRightBadge.icon && <span className="text-xs">{topRightBadge.icon}</span>}
              <span className="text-zinc-800 text-xs font-bold">{topRightBadge.text}</span>
            </>
          ) : null}
        </div>
      )}

      {/* Top-left badge */}
      {topLeftBadge && (
        <div className="absolute top-3 left-3  py-1 bg-black/20 backdrop-blur-sm rounded-md border border-white/20">
          <div className="flex items-center gap-1">
            {topLeftBadge.icon && <span className="text-xs">{topLeftBadge.icon}</span>}
            <span className="text-white text-xs font-semibold">{topLeftBadge.text}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const CardBadges: React.FC<{
  badges?: Badge[];
  difficulty?: { level: DifficultyLevel; label: string };
  status?: { label: string; color: 'pending' | 'in-progress' | 'completed' | 'graded' };
}> = ({ badges, difficulty, status }) => {
    const statusStyle = status ? STATUS_CONFIG[status.color]?.style : undefined;
    console.log('CardBadges rendering with status:', statusStyle);
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* Status badge */}
      {status && status?.color && (
        <div className={`px-2 py-1 rounded-md flex items-center gap-1 ${STATUS_CONFIG[status?.color]?.style}`}>
          <span className="text-xs">{STATUS_CONFIG[status.color]?.icon}</span>
          <span className="text-xs font-bold">{status.label}</span>
        </div>
      )}

      {/* Difficulty badge */}
      {difficulty && (
        <div className={`px-2 py-1 rounded-md flex items-center gap-1 ${DIFFICULTY_CONFIG[difficulty.level].style}`}>
          <span className="text-xs">{DIFFICULTY_CONFIG[difficulty.level].icon}</span>
          <span className="text-xs font-bold">{difficulty.label}</span>
        </div>
      )}

      {/* Custom badges */}
      {badges?.map((badge, index) => {
        const colorClass = badge.color ? BADGE_COLORS[badge.color] : 'bg-gray-100 text-gray-800';
        const variantClass = badge.variant === 'gradient' 
          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-zinc-900' 
          : colorClass;

        return (
          <div key={index} className={`px-2 py-1 rounded-md flex items-center gap-1 shadow-sm ${variantClass}`}>
            {badge.icon && <span className="text-xs">{badge.icon}</span>}
            <span className="text-xs font-bold">{badge.text}</span>
          </div>
        );
      })}
    </div>
  );
};

const CardMetadataItem: React.FC<CardMetadata> = ({ label, value, icon, color }) => {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-gray-500">{label}:</span>
      <span className={`font-medium flex items-center gap-1 ${color || 'text-gray-700'}`}>
        {icon && (typeof icon === 'string' ? <span>{icon}</span> : icon)}
        {typeof value === 'number' ? formatNumber(value) : value}
      </span>
    </div>
  );
};

const CardActions: React.FC<{ actions: CardAction[] }> = ({ actions }) => {
  const renderButton = (action: CardAction, index: number) => {
    const baseClasses = "relative w-full h-10 px-4 rounded-xl inline-flex justify-center items-center overflow-hidden cursor-pointer transition-all duration-300 active:scale-[0.98] shadow-md font-bold text-xs";
    
    const variantClasses = {
      primary: "bg-gradient-to-r from-gray-900 to-black text-white hover:from-gray-800 hover:to-gray-900",
      secondary: "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700",
      outline: "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white",
      ghost: "text-gray-900 hover:bg-gray-100",
    };

    const buttonContent = (
      <div className={`${baseClasses} ${variantClasses[action.variant || 'primary']} ${action.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
        {/* Background shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        
        {action.loading ? (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
        ) : (
          <>
            <span className="relative z-10">{action.label}</span>
            {action.icon && <span className="relative z-10 ml-2">{action.icon}</span>}
          </>
        )}
      </div>
    );

    if (action.href && !action.disabled) {
      return (
        <Link key={index} href={action.href} className="block w-full" prefetch={false}>
          {buttonContent}
        </Link>
      );
    }

    return (
      <button
        key={index}
        onClick={action.onClick}
        disabled={action.disabled || action.loading}
        className="w-full"
      >
        {buttonContent}
      </button>
    );
  };

  return (
    <div className="space-y-2">
      {actions.map((action, index) => renderButton(action, index))}
    </div>
  );
};

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-600">Progress</span>
        <span className="text-xs font-bold text-gray-800">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

const LoadingSkeleton: React.FC<{ size: CardSize }> = ({ size }) => {
  const sizeConfig = SIZE_CONFIG[size];
  
  return (
    <div className={`w-full ${sizeConfig.card} bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-pulse`}>
      <div className={`${sizeConfig.header} bg-gray-200`}></div>
      <div className={sizeConfig.padding}>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-full mb-4"></div>
        <div className="h-8 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );
};

// ===================================================================
// Main Card Component
// ===================================================================

export const CustomCard: React.FC<CustomCardProps> = React.memo(({
  // Content
  title,
  subtitle,
  description,
  
  // Visual
  variant = 'default',
  size = 'md',
  bgColor,
  headerImage,
  icon,
  
  // Badges
  badges,
  topLeftBadge,
  topRightBadge,
  
  // Metadata
  metadata,
  
  // Status
  status,
  
  // Actions
  actions = [],
  onCardClick,
  
  // Features
  rating,
  progress,
  completedCount,
  difficulty,
  
  // Styling
  className = '',
  hoverable = true,
  animated = true,
  
  // Loading
  loading = false,
}) => {
  const sizeConfig = SIZE_CONFIG[size];

  if (loading) {
    return <LoadingSkeleton size={size} />;
  }

  const cardClasses = `
    group relative w-full ${sizeConfig.card}
    bg-white rounded-xl border border-gray-200 shadow-sm
    ${hoverable ? 'hover:shadow-lg transition-all duration-300 hover:-translate-y-1' : ''}
    ${onCardClick ? 'cursor-pointer' : ''}
    overflow-hidden
    ${className}
  `;

  return (
    <div className={cardClasses} onClick={onCardClick}>
      {/* Gradient background overlay on hover */}
      {animated && (
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      )}

      {/* Header */}
      {(icon || headerImage || topLeftBadge || topRightBadge || rating) && (
        <CardHeader
          bgColor={bgColor}
          icon={icon}
          topLeftBadge={topLeftBadge}
          topRightBadge={topRightBadge}
          rating={rating}
          size={size}
          animated={animated}
        />
      )}

      {/* Content */}
      <div className={`relative ${sizeConfig.padding} space-y-3`}>
        {/* Badges */}
        {(badges || difficulty || status) && (
          <CardBadges badges={badges} difficulty={difficulty} status={status} />
        )}

        {/* Title and subtitle */}
        <div className="space-y-2">
          <h3 className={`text-zinc-900 ${sizeConfig.title} font-bold leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors duration-300`}>
            {title}
          </h3>
          
          {subtitle && (
            <p className={`text-stone-600 ${sizeConfig.subtitle} font-normal leading-relaxed line-clamp-2`} title={subtitle}>
              {subtitle}
            </p>
          )}

          {description && (
            <p className="text-stone-500 text-xs leading-relaxed line-clamp-3">
              {description}
            </p>
          )}
        </div>

        {/* Metadata */}
        {metadata && metadata.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-gray-100">
            {metadata.map((item, index) => (
              <CardMetadataItem key={index} {...item} />
            ))}
          </div>
        )}

        {/* Progress bar */}
        {progress !== undefined && <ProgressBar progress={progress} />}

        {/* Completed count */}
        {completedCount && (
          <div className="flex items-center text-stone-500 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              {formatNumber(completedCount)} students completed
            </span>
          </div>
        )}

        {/* Actions */}
        {actions.length > 0 && (
          <div className="pt-2">
            <CardActions actions={actions} />
          </div>
        )}
      </div>
    </div>
  );
});

CustomCard.displayName = 'CustomCard';

export default CustomCard;