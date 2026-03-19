import { createNavigationContainerRef } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

const pendingActions = [];

function runOrQueue(action) {
  if (navigationRef.isReady()) {
    action();
    return;
  }

  pendingActions.push(action);
}

export function onNavigationReady() {
  while (pendingActions.length > 0) {
    const action = pendingActions.shift();
    action?.();
  }
}

export function navigate(name, params) {
  runOrQueue(() => {
    navigationRef.navigate(name, params);
  });
}

export function replace(name, params) {
  runOrQueue(() => {
    navigationRef.resetRoot({
      index: 0,
      routes: [{ name, params }],
    });
  });
}
