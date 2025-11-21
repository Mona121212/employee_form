import EmployeeForm from "@/components/employee-form";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <EmployeeForm />
    </View>
  );
}
