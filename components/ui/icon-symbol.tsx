// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  // Tabs
  'house.fill': 'home',
  'person.2.fill': 'people',
  'indianrupeesign': 'currency-rupee',
  'gear': 'settings',
  
  // Settings & Profile
  'lock.fill': 'lock',
  'key.fill': 'vpn-key',
  'star.fill': 'star',
  'box.truck.fill': 'local-shipping',
  'list.bullet.rectangle.fill': 'list-alt',
  'questionmark.circle.fill': 'help-outline',
  'doc.text.fill': 'description',
  'pencil': 'edit',
  'rectangle.portrait.and.arrow.right': 'logout',
  'chevron.right': 'chevron-right',
  'chevron.left': 'chevron-left',
  'hand.raised.fill': 'privacy-tip',
  
  // Misc
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'list.bullet.rectangle': 'list-alt',
  'arrow.clockwise': 'refresh',
  'arrow.up': 'arrow-upward',
  'arrow.down': 'arrow-downward',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
