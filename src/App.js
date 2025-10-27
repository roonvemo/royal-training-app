import React, { useEffect } from "react";
import "./App.css";
import { db } from "./firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

function App() {
  useEffect(() => {
    // 🔥 تجربة الاتصال بـ Firebase وجلب بيانات من مجموعة "users"
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        querySnapshot.forEach((doc) => {
          console.log(`${doc.id} =>`, doc.data());
        });
        console.log("✅ الاتصال بـ Firebase ناجح!");
      } catch (error) {
        console.error("❌ خطأ في الاتصال بـ Firebase:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div
      className="App"
      style={{
        fontFamily: "Tajawal, sans-serif",
        backgroundColor: "#fff8f3",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src="/logo192.png"
        alt="Royal Bee Logo"
        style={{ width: 100, height: 100, marginBottom: 20 }}
      />
      <h1 style={{ color: "#FF751F" }}> Royal Bee Training </h1>
      <p>مرحبًا بك في تطبيق التدريب الجديد!</p>
      <p>تم إعداد التطبيق بنجاح ويعمل الآن في وضع PWA ✅</p>
    </div>
  );
}

export default App;
