import { useState, useEffect } from 'react';
import axios from 'axios';
import { EventCard } from './components/EventCard';
import { useGoogleLogin } from '@react-oauth/google';

interface EventType {
  id: string;
  titulo: string;
  descricao: string;
  localizacao: string;
  startTime: string;
  endTime: string;
}

interface UserType {
  email: string;
  nome: string;
}

function App() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    axios.get('http://localhost:3001/events')
      .then(response => setEvents(response.data))
      .catch(err => console.error("Erro ao buscar eventos do back-end", err));
  }, []);

  const loginWithGmail = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const userInfo = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
        });

        const backendResponse = await axios.post('http://localhost:3001/auth/google', {
          email: userInfo.data.email,
          nome: userInfo.data.name 
        });

        setUser(backendResponse.data.user);
      } catch (error) {
        console.error("Erro ao fazer login", error);
      }
    }
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-emerald-100">
     
      <header className="border-b border-slate-200 bg-white sticky top-0 z-50 backdrop-blur-md bg-white/90">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-slate-900">
              Portal deEventos Universitários
            </h1>
            <p className="text-xs md:text-sm text-slate-500 mt-0.5 font-medium">
              Descubra atividades gratuitas e sincronize com seu calendário.
            </p>
          </div>
          
          <div>
            {user ? (
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <span className="text-sm font-semibold text-slate-700 block">Olá, {user.nome}</span>
                  <span className="text-xs text-slate-400 block">{user.email}</span>
                </div>
                <button 
                  onClick={() => setUser(null)} 
                  className="text-sm font-medium text-rose-600 hover:text-rose-700 hover:underline transition-colors bg-rose-50 px-3 py-1.5 rounded-full"
                >
                  Sair
                </button>
              </div>
            ) : (
              <button 
                onClick={() => loginWithGmail()} 
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-950 text-white hover:bg-slate-800 rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow active:scale-98"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                Entrar com Gmail
              </button>
            )}
          </div>
        </div>
      </header>

      
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Próximos Eventos</h2>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-400 font-medium">Nenhum evento disponível no momento.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {events.map(event => (
              <EventCard key={event.id} event={event} userLoggedIn={!!user} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;