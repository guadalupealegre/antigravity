import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verificamos si tenemos credenciales reales y válidas
const isRealSupabase = supabaseUrl && supabaseAnonKey && supabaseUrl !== 'TU_SUPABASE_URL';

let supabaseInstance = null;

if (isRealSupabase) {
  try {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.error('Error al inicializar Supabase real:', error);
  }
}

// Datos iniciales para cuando usamos LocalStorage
const DEFAULT_PROJECTS = [
  {
    id: '1',
    nombre: 'Agente de IA para Code Review',
    descripcion: 'Un asistente inteligente integrado que analiza repositorios de código, detecta vulnerabilidades de seguridad, optimiza el rendimiento y genera pull requests automáticos con sugerencias detalladas.',
    tecnologias: ['React', 'Tailwind CSS', 'Node.js', 'OpenAI API', 'GitHub API'],
    url_proyecto: 'https://github.com/guadalupe-alegre/ai-code-reviewer',
    imagen_url: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString() // hace 30 días
  },
  {
    id: '2',
    nombre: 'SaaS Dashboard de Métricas Descentralizadas',
    descripcion: 'Plataforma analítica interactiva para startups que procesa eventos financieros en tiempo real y calcula métricas clave como MRR, LTV, CAC y tasa de abandono con visualizaciones de alto rendimiento.',
    tecnologias: ['React', 'Tailwind CSS', 'Vite', 'Recharts', 'Supabase'],
    url_proyecto: 'https://github.com/guadalupe-alegre/saas-metrics-dashboard',
    imagen_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString() // hace 15 días
  },
  {
    id: '3',
    nombre: 'Stitch Portfolio Generator',
    descripcion: 'Una aplicación drag-and-drop para que desarrolladores construyan y desplieguen sus portafolios profesionales con temas dinámicos, analytics y formularios de contacto listos para producción.',
    tecnologias: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'PostgreSQL'],
    url_proyecto: 'https://github.com/guadalupe-alegre/stitch-portfolio',
    imagen_url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString() // hace 5 días
  }
];

// Implementación de mock de Supabase usando LocalStorage
class MockSupabaseClient {
  constructor() {
    this.auth = {
      signUp: async ({ email, password }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
        if (users.find(u => u.email === email)) {
          return { data: { user: null }, error: { message: 'El usuario ya existe.' } };
        }
        const newUser = { id: Math.random().toString(36).substr(2, 9), email };
        users.push({ ...newUser, password });
        localStorage.setItem('mock_users', JSON.stringify(users));
        
        // Autologuear al registrar
        localStorage.setItem('mock_session', JSON.stringify({ user: newUser }));
        this._notifyAuthStateChange();
        return { data: { user: newUser }, error: null };
      },
      signInWithPassword: async ({ email, password }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
          return { data: { session: null }, error: { message: 'Credenciales inválidas.' } };
        }
        const sessionUser = { id: user.id, email: user.email };
        const session = { user: sessionUser };
        localStorage.setItem('mock_session', JSON.stringify(session));
        this._notifyAuthStateChange();
        return { data: { session, user: sessionUser }, error: null };
      },
      signOut: async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        localStorage.removeItem('mock_session');
        this._notifyAuthStateChange();
        return { error: null };
      },
      getSession: async () => {
        const sessionStr = localStorage.getItem('mock_session');
        if (!sessionStr) return { data: { session: null }, error: null };
        return { data: { session: JSON.parse(sessionStr) }, error: null };
      },
      onAuthStateChange: (callback) => {
        if (!this.listeners) this.listeners = [];
        this.listeners.push(callback);
        
        // Ejecución inmediata con el estado actual
        const sessionStr = localStorage.getItem('mock_session');
        const session = sessionStr ? JSON.parse(sessionStr) : null;
        const event = session ? 'SIGNED_IN' : 'SIGNED_OUT';
        callback(event, session);

        return {
          data: {
            subscription: {
              unsubscribe: () => {
                this.listeners = this.listeners.filter(l => l !== callback);
              }
            }
          }
        };
      }
    };

    this.listeners = [];
    
    // Inicializar proyectos por defecto si no existen
    if (!localStorage.getItem('mock_projects')) {
      localStorage.setItem('mock_projects', JSON.stringify(DEFAULT_PROJECTS));
    }
  }

  _notifyAuthStateChange() {
    const sessionStr = localStorage.getItem('mock_session');
    const session = sessionStr ? JSON.parse(sessionStr) : null;
    const event = session ? 'SIGNED_IN' : 'SIGNED_OUT';
    this.listeners.forEach(callback => callback(event, session));
  }

  from(table) {
    const self = this;
    if (table !== 'proyectos') {
      throw new Error(`Tabla ${table} no soportada en el mock.`);
    }

    return {
      select: () => {
        return {
          order: (column, { ascending = true } = {}) => {
            const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
            projects.sort((a, b) => {
              const valA = a[column] || '';
              const valB = b[column] || '';
              return ascending ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
            });
            return Promise.resolve({ data: projects, error: null });
          },
          then: (resolve) => {
            const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
            resolve({ data: projects, error: null });
          }
        };
      },
      insert: (dataArray) => {
        return {
          select: () => ({
            single: async () => {
              await new Promise(resolve => setTimeout(resolve, 300));
              const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
              const newProject = {
                ...dataArray[0],
                id: Math.random().toString(36).substr(2, 9),
                created_at: new Date().toISOString()
              };
              projects.push(newProject);
              localStorage.setItem('mock_projects', JSON.stringify(projects));
              return { data: newProject, error: null };
            }
          })
        };
      },
      update: (updatedData) => {
        return {
          eq: (column, value) => {
            return {
              select: () => ({
                single: async () => {
                  await new Promise(resolve => setTimeout(resolve, 300));
                  const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
                  const idx = projects.findIndex(p => p[column] === value);
                  if (idx === -1) {
                    return { data: null, error: { message: 'Proyecto no encontrado.' } };
                  }
                  const updatedProject = { ...projects[idx], ...updatedData };
                  projects[idx] = updatedProject;
                  localStorage.setItem('mock_projects', JSON.stringify(projects));
                  return { data: updatedProject, error: null };
                }
              })
            };
          }
        };
      },
      delete: () => {
        return {
          eq: (column, value) => {
            return {
              then: async (resolve) => {
                await new Promise(r => setTimeout(r, 300));
                const projects = JSON.parse(localStorage.getItem('mock_projects') || '[]');
                const filtered = projects.filter(p => p[column] !== value);
                localStorage.setItem('mock_projects', JSON.stringify(filtered));
                resolve({ error: null });
              }
            };
          }
        };
      }
    };
  }
}

export const supabase = isRealSupabase ? supabaseInstance : new MockSupabaseClient();
export const isMock = !isRealSupabase;
