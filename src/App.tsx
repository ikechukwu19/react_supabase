import { useEffect, useState } from "react";
import "./App.css";
import TaskManager from "./components/TaskManager";
import { Auth } from "./components/Auth";
import { supabase } from "./supabase-client";

function App() {
  const [session, setSession] = useState<any>(null);

  const fetchSession = async () => {
    const currentSession = await supabase.auth.getSession();
    setSession(currentSession.data.session);
  };
  const logOut = async () => {
    await supabase.auth.signOut();
  };
  useEffect(() => {
    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);
  return (
    <>
      {session ? (
        <>
          <button onClick={logOut}>Log Out</button>
          <TaskManager session={session} />
        </>
      ) : (
        <Auth />
      )}
    </>
  );
}

export default App;
