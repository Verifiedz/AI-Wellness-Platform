import { Alert, Platform } from 'react-native';

/**
 * react-native-web ships `Alert.alert` as a no-op, so every confirmation in
 * the app (log out, delete entry, delete account, block user, ...) silently
 * did nothing in a browser. This installs a web implementation on top of the
 * native browser dialogs. Native iOS/Android are untouched.
 *
 *  - no / one button  -> window.alert, then that button's onPress
 *  - cancel + action  -> window.confirm (OK runs the action, Cancel the cancel button)
 *  - 3+ choices       -> window.prompt with a numbered list
 */
export function installWebAlert() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;

  const text = (title, message) => [title, message].filter(Boolean).join('\n\n');
  const run = (button) => {
    if (button && typeof button.onPress === 'function') button.onPress();
  };

  Alert.alert = (title, message, buttons) => {
    const list = Array.isArray(buttons) ? buttons : [];
    const cancel = list.find((b) => b.style === 'cancel');
    const actions = list.filter((b) => b !== cancel);

    if (list.length <= 1) {
      window.alert(text(title, message));
      run(list[0]);
      return;
    }

    if (actions.length === 1) {
      if (window.confirm(text(title, message))) run(actions[0]);
      else run(cancel);
      return;
    }

    const menu = actions.map((b, i) => `${i + 1}. ${b.text}`).join('\n');
    const answer = window.prompt(`${text(title, message)}\n\n${menu}\n\nEnter a number (Cancel to dismiss):`);
    const picked = actions[Number(answer) - 1];
    if (picked) run(picked);
    else run(cancel);
  };
}
