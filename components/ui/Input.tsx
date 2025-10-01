import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import { cn } from '@/lib/utils';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  className,
  ...props
}: InputProps) {
  return (
    <View className="w-full">
      {label && (
        <Text className="text-sm font-medium text-gray-700 mb-2">
          {label}
        </Text>
      )}
      <View className="relative">
        {leftIcon && (
          <View className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
            {leftIcon}
          </View>
        )}
        <TextInput
          className={cn(
            'w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900',
            'focus:border-primary-500 focus:ring-1 focus:ring-primary-500',
            leftIcon && 'pl-10',
            rightIcon && 'pr-10',
            error && 'border-red-500',
            className
          )}
          placeholderTextColor="#9CA3AF"
          {...props}
        />
        {rightIcon && (
          <View className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightIcon}
          </View>
        )}
      </View>
      {error && (
        <Text className="text-sm text-red-600 mt-1">
          {error}
        </Text>
      )}
    </View>
  );
}
