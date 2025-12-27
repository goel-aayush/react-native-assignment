// App.tsx
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import OfflineNotice from "./src/components/common/OfflineNotice";

export default function App() {
  return (
    <SafeAreaProvider>
      <AppNavigator />
      <OfflineNotice />
    </SafeAreaProvider>
  );
}
