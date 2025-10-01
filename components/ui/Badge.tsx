import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

interface BadgeProps extends ViewProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const badgeVariants = {
  default: 'bg-gray-100 border-gray-200',
  success: 'bg-green-100 border-green-200',
  warning: 'bg-yellow-100 border-yellow-200',
  error: 'bg-red-100 border-red-200',
  info: 'bg-blue-100 border-blue-200',
};

const badgeSizes = {
  sm: 'px-2 py-1 rounded',
  md: 'px-3 py-1.5 rounded-md',
  lg: 'px-4 py-2 rounded-lg',
};

const textVariants = {
  default: 'text-gray-800',
  success: 'text-green-800',
  warning: 'text-yellow-800',
  error: 'text-red-800',
  info: 'text-blue-800',
};

const textSizes = {
  sm: 'text-xs font-medium',
  md: 'text-sm font-medium',
  lg: 'text-base font-medium',
};

export function Badge({
  variant = 'default',
  size = 'md',
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <View
      className={cn(
        'border inline-flex items-center justify-center',
        badgeVariants[variant],
        badgeSizes[size],
        className
      )}
      {...props}
    >
      <Text className={cn(textVariants[variant], textSizes[size])}>
        {children}
      </Text>
    </View>
  );
}
