import { ReactNode, useId, useState } from 'react';
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppStore } from '@/stores';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  helperText?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
  disabled?: boolean;
};

export function Input({ label, error, helperText, leftElement, rightElement, disabled = false, secureTextEntry = false, className, onBlur, onFocus, ...props }: InputProps) {
  const messageId = useId();
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const theme = useAppStore((s) => s.theme);
  const message = error ?? helperText;
  const borderClass = error ? 'border-rose-500 dark:border-rose-500' : focused ? 'border-violet-500 dark:border-violet-400' : 'border-slate-300 dark:border-slate-700';

  return (
    <View className="w-full gap-2">
      {label ? <Text className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</Text> : null}
      <View className={`min-h-14 flex-row items-center rounded-2xl border bg-slate-50 px-4 dark:bg-slate-900 ${borderClass} ${disabled ? 'opacity-50' : ''}`}>
        {leftElement ? <View className="mr-3">{leftElement}</View> : null}
        <TextInput
          {...props}
          accessibilityLabel={props.accessibilityLabel ?? label}
          accessibilityState={{ disabled }}
          aria-describedby={message ? messageId : undefined}
          aria-invalid={Boolean(error)}
          className={`flex-1 py-4 text-base text-slate-900 dark:text-white ${className ?? ''}`}
          editable={!disabled && props.editable !== false}
          onBlur={(event) => { setFocused(false); onBlur?.(event); }}
          onFocus={(event) => { setFocused(true); onFocus?.(event); }}
          placeholderTextColor={theme === 'dark' ? '#64748b' : '#94a3b8'}
          secureTextEntry={secureTextEntry && !passwordVisible}
        />
        {rightElement ? <View className="ml-3">{rightElement}</View> : null}
        {secureTextEntry ? (
          <Pressable accessibilityLabel={passwordVisible ? 'Sembunyikan password' : 'Tampilkan password'} accessibilityRole="button" className="ml-3 rounded-lg p-2 active:bg-slate-200 dark:active:bg-slate-800" disabled={disabled} onPress={() => setPasswordVisible((visible) => !visible)}>
            <Feather name={passwordVisible ? 'eye' : 'eye-off'} size={20} color={theme === 'dark' ? '#cbd5e1' : '#64748b'} />
          </Pressable>
        ) : null}
      </View>
      {message ? <Text id={messageId} className={`text-sm ${error ? 'text-rose-500 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}`}>{message}</Text> : null}
    </View>
  );
}
