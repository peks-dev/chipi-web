import { createServerClient } from '@/lib/supabase/server';

type Destination = {
  id: string;
  nombre: string;
  tipo: string;
  cluster_geografico: string;
  exp_nivel_intensidad: number;
  exp_energia: string;
  cur_narrativa: string;
};

async function getDestinations(): Promise<Destination[]> {
  const supabase = await createServerClient();
  
  const { data, error } = await supabase
    .from('destinations')
    .select('id, nombre, tipo, cluster_geografico, exp_nivel_intensidad, exp_energia, cur_narrativa')
    .eq('activo', true)
    .limit(6);

  if (error) {
    console.error('Error fetching destinations:', error);
    return [];
  }

  return data || [];
}

const getTipoLabel = (tipo: string) => {
  const labels: Record<string, string> = {
    naturaleza: 'Naturaleza',
    zona_arqueologica: 'Zona Arqueológica',
    pueblo_magico: 'Pueblo Mágico',
    playa: 'Playa',
    ciudad: 'Ciudad',
  };
  return labels[tipo] || tipo;
};

const getIntensityStars = (level: number) => {
  return '★'.repeat(level) + '☆'.repeat(5 - level);
};

export default async function Hero() {
  const destinations = await getDestinations();

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Descubre Yucatán</h1>
          <p className="text-lg text-muted-foreground">
            Explora nuestros destinos magiaquitos - datos traídos desde Supabase
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            ✅ Conexión a Supabase exitosa (Server Component)
          </p>
        </div>

        {destinations.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No hay destinos disponibles
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                className="border rounded-lg p-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{dest.nombre}</h3>
                  <span className="text-xs bg-secondary px-2 py-1 rounded">
                    {getTipoLabel(dest.tipo)}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {dest.cur_narrativa?.slice(0, 100) || 'Sin descripción'}
                  {(dest.cur_narrativa?.length || 0) > 100 && '...'}
                </p>
                
                <div className="flex justify-between text-sm">
                  <span>
                    <span className="font-medium">Intensidad:</span>{' '}
                    <span className="text-yellow-500">
                      {getIntensityStars(dest.exp_nivel_intensidad)}
                    </span>
                  </span>
                  <span>
                    <span className="font-medium">Energía:</span> {dest.exp_energia}
                  </span>
                </div>
                
                <div className="mt-2 text-xs text-muted-foreground">
                  Cluster: {dest.cluster_geografico}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Total de destinos carregados: {destinations.length}
          </p>
        </div>
      </div>
    </section>
  );
}