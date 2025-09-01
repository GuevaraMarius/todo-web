"use client";
import { Provider } from "react-redux";
import { store } from "./store";
import { ConfigProvider, App, theme } from "antd";
const { darkAlgorithm } = theme;

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider 
       theme={{
        token: {
          colorPrimary: "#2563eb",
          colorInfo: "#2563eb",
          colorIcon: "#2563eb",
        },
        components: {
          Button: {
            primaryColor: "#fff",
            paddingBlock: 20,
            paddingInline: 25,
            fontWeight: 500,
          },
          Input: {
            paddingBlock: 10,
            colorBgContainer: "rgb(243,244,246)",
            colorIcon: "#2563eb",
            colorIconHover: "rgba(28, 203, 22, 1)",
          },
          Typography: {
            fontFamilyCode: "Apple Color Emoji",
            marginXS: 1,
            marginXXS: 1,
            paddingSM: 1,
            titleMarginBottom: "10px",
            titleMarginTop: "0",
          },
        },
      }}
    >
      <App>
        <Provider store={store}>{children}</Provider>
      </App>
    </ConfigProvider>
  );
}