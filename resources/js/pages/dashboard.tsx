import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <h2 className="text-xl font-bold bg-white-100 dark:bg-neutral-800 px-4 py-2 rounded-lg inline-block mb-1">
        Bienvenido a UTBIS
    </h2>
    <p className="text-white-600 dark:text-white-300 bg-white dark:bg-white p-4">
            La UTBIS se destaca como una institución de vanguardia comprometida con la excelencia académica y la innovación tecnológica. A través de este panel, centralizamos las herramientas clave para potenciar el desarrollo técnico de nuestra comunidad universitaria.
        </p>
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <h2 className="text-xl font-bold bg-white-100 dark:bg-neutral-800 px-4 py-2 rounded-lg inline-block mb-1">
        Monitoreo y Control de Laboratorios
    </h2>
    <p className="text-white-600 dark:text-white-300 bg-white dark:bg-white p-4">
            Comprometidos con la seguridad y automatización de la infraestructura en UTBIS, este módulo permite gestionar el acceso eficiente a los laboratorios institucionales, garantizando un entorno controlado y óptimo para las prácticas de los estudiantes.
        </p>                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <h2 className="text-xl font-bold bg-white-100 dark:bg-neutral-800 px-4 py-2 rounded-lg inline-block mb-1">
        Innovación y Desarrollo de Software
    </h2>
    <p className="text-white-600 dark:text-white-300 bg-white dark:bg-white p-4">
           El ecosistema tecnológico de la UTBIS impulsa la creación de soluciones digitales modernas. Desde este panel de control de Laravel, integramos servicios avanzados para optimizar los flujos de trabajo e impulsar los proyectos de software del plantel.
        </p>  
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                  <img 
        src="/images/logo-utbis.png" 
        alt="Logo UTBIS" 
        className="w-315 
        h-auto rounded-lg shadow-md" 
    />
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
