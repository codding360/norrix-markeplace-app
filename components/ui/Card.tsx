import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/utils';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outlined';
  children: React.ReactNode;
}

const cardVariants = {
  default: 'bg-white rounded-lg',
  elevated: 'bg-white rounded-lg shadow-lg',
  outlined: 'bg-white rounded-lg border border-gray-200',
};

export function Card({ variant = 'default', children, className, ...props }: CardProps) {
  return (
    <View className={cn(cardVariants[variant], className)} {...props}>
      {children}
    </View>
  );
}

export function CardHeader({ children, className, ...props }: ViewProps & { children: React.ReactNode }) {
  return (
    <View className={cn('p-4 pb-2', className)} {...props}>
      {children}
    </View>
  );
}

export function CardContent({ children, className, ...props }: ViewProps & { children: React.ReactNode }) {
  return (
    <View className={cn('p-4 pt-0', className)} {...props}>
      {children}
    </View>
  );
}

export function CardFooter({ children, className, ...props }: ViewProps & { children: React.ReactNode }) {
  return (
    <View className={cn('p-4 pt-2 flex-row items-center', className)} {...props}>
      {children}
    </View>
  );
}
