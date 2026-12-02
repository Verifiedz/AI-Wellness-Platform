import { Alert, Platform } from 'react-native';
import { installWebAlert } from '../src/utils/webAlert';

describe('installWebAlert', () => {
  const originalOS = Platform.OS;
  const originalAlert = Alert.alert;

  beforeEach(() => {
    global.window = global.window || {};
    window.alert = jest.fn();
    window.confirm = jest.fn();
    window.prompt = jest.fn();
  });

  afterEach(() => {
    Platform.OS = originalOS;
    Alert.alert = originalAlert;
  });

  it('does nothing on native', () => {
    Platform.OS = 'ios';
    installWebAlert();
    expect(Alert.alert).toBe(originalAlert);
  });

  describe('on web', () => {
    beforeEach(() => {
      Platform.OS = 'web';
      installWebAlert();
    });

    it('runs the action when a cancel/action confirm is accepted', () => {
      window.confirm.mockReturnValue(true);
      const onPress = jest.fn();
      const onCancel = jest.fn();
      Alert.alert('Log out', 'Sure?', [
        { text: 'Cancel', style: 'cancel', onPress: onCancel },
        { text: 'Log out', style: 'destructive', onPress },
      ]);
      expect(onPress).toHaveBeenCalledTimes(1);
      expect(onCancel).not.toHaveBeenCalled();
    });

    it('runs cancel (not the action) when the confirm is declined', () => {
      window.confirm.mockReturnValue(false);
      const onPress = jest.fn();
      const onCancel = jest.fn();
      Alert.alert('Log out', 'Sure?', [
        { text: 'Cancel', style: 'cancel', onPress: onCancel },
        { text: 'Log out', onPress },
      ]);
      expect(onPress).not.toHaveBeenCalled();
      expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('shows a plain alert for a message with no buttons', () => {
      Alert.alert('Error', 'Failed');
      expect(window.alert).toHaveBeenCalledWith('Error\n\nFailed');
    });

    it('lets the user pick from 3+ choices by number', () => {
      window.prompt.mockReturnValue('2');
      const a = jest.fn();
      const b = jest.fn();
      Alert.alert('Post options', 'Pick', [
        { text: 'Report', onPress: a },
        { text: 'Block', onPress: b },
        { text: 'Cancel', style: 'cancel' },
      ]);
      expect(a).not.toHaveBeenCalled();
      expect(b).toHaveBeenCalledTimes(1);
    });
  });
});
