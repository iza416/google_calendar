import React from 'react';

interface EventProps {
  event: {
    id: string;
    titulo: string;
    descricao: string;
    localizacao: string;
    startTime: string;
    endTime: string;
  };
  userLoggedIn: boolean;
}

export const EventCard: React.FC<EventProps> = ({ event, userLoggedIn }) => {

  const handleAddToCalendarDirect = () => {
    const formatGoogleDate = (dateString: string) => {
      const d = new Date(dateString);
      return d.toISOString().replace(/-|:|\.\d\d\d/g, "");
    };

    const dates = `${formatGoogleDate(event.startTime)}/${formatGoogleDate(event.endTime)}`;
    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.titulo)}&dates=${dates}&details=${encodeURIComponent(event.descricao)}&location=${encodeURIComponent(event.localizacao)}&sf=true&output=xml`;

    window.open(googleCalendarUrl, '_blank');
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-0.5">
      <div>
       
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors tracking-tight leading-snug">
          {event.titulo}
        </h3>
        
       
        <p className="text-slate-500 text-sm mt-2 leading-relaxed font-normal">
          {event.descricao}
        </p>

        
        <div className="mt-5 space-y-2 border-t border-slate-50 pt-4">
          <div className="flex items-center gap-2.5 text-slate-600 text-xs font-medium">
            <span className="text-base text-slate-400"></span>
            <span>{event.localizacao}</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-600 text-xs font-medium">
            <span className="text-base text-slate-400"></span>
            <span>{new Date(event.startTime).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short' })}</span>
          </div>
        </div>
      </div>
      
     
      <div className="mt-6">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            if (!userLoggedIn) {
              alert('Por favor, faça login com o Gmail primeiro!');
              return;
            }
            handleAddToCalendarDirect();
          }}
          className="w-full text-center py-2.5 px-4 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white rounded-xl font-semibold text-xs tracking-wide uppercase transition-all duration-200 active:scale-98"
        >
          Sincronizar com Agenda
        </button>
      </div>
    </div>
  );
};