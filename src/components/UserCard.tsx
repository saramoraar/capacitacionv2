import React from 'react';

// Paso 1: Definimos la Interfaz para tipar las Props
interface UserCardProps {
  nombre: string;
  puesto: string;
}

// Paso 2: Creamos el Componente
export const UserCard: React.FC<UserCardProps> = ({ nombre, puesto }) => {
  return (
    <div className="bg-[#E5DECC] border-4 border-[#161512] p-8 rounded-[20px] shadow-[6px_6px_0px_0px_#161512] max-w-sm">
      <h2 className="ont-['Bagel_Fat_One',system-ui] font-normal text-3xl uppercase text-[#161512] mt-0 mb-2">
        {nombre}
      </h2>
      <p className="font-['Poppins',sans-serif] text-base font-thin border-2 border-[#161512] inline-block px-3 py-1 text-[#161512] m-0 rounded-[20px]">
        {puesto}
      </p>
    </div>
  );
};