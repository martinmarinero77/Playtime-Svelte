<script>
    import Navbar from "../../components/Navbar.svelte";
    import PageHeader from "../../components/PageHeader.svelte";
    import FiltroDeportes from "../../components/FiltroDeportes.svelte";
    import { eventosApi } from "../../lib/api.js";
    import {
        LIMITES,
        limpiarTexto,
        obtenerFechaLocalHoy,
        obtenerHoraLocalActual,
    } from "../../lib/validations.js";

    let { onNavigate = () => {} } = $props();

    let titulo = $state("");
    let deporte = $state("Futbol");
    let fecha = $state("");
    let hora = $state("20:00");
    let ubicacionTexto = $state("");
    let cupoMaximo = $state(10);
    let visibilidad = $state("PUBLICO");
    let modoIngreso = $state("LIBRE");
    let descripcion = $state("");

    let procesando = $state(false);
    let errorMsg = $state("");

    const fechaMinima = obtenerFechaLocalHoy();

    let horaMinima = $derived(
        fecha === fechaMinima ? obtenerHoraLocalActual() : undefined,
    );

    async function handleCrearEvento(e) {
        e.preventDefault();
        errorMsg = "";

        const tituloLimpio = limpiarTexto(titulo);
        const ubicacionLimpia = limpiarTexto(ubicacionTexto);
        const descripcionLimpia = limpiarTexto(descripcion);
        const cupoNum = Number(cupoMaximo);

        if (!tituloLimpio || !fecha || !hora) {
            errorMsg = "Completá el título, la fecha y la hora del partido.";
            return;
        }
        if (
            tituloLimpio.length < LIMITES.tituloEvento.min ||
            tituloLimpio.length > LIMITES.tituloEvento.max
        ) {
            errorMsg = `El título debe tener entre ${LIMITES.tituloEvento.min} y ${LIMITES.tituloEvento.max} caracteres.`;
            return;
        }
        if (
            cupoNum < LIMITES.cupoEvento.min ||
            cupoNum > LIMITES.cupoEvento.max
        ) {
            errorMsg = `El cupo debe estar entre ${LIMITES.cupoEvento.min} y ${LIMITES.cupoEvento.max} jugadores.`;
            return;
        }

        const fechaHoraObj = new Date(`${fecha}T${hora}`);
        if (fechaHoraObj <= new Date()) {
            errorMsg =
                "No podés crear un partido en una fecha u horario que ya pasó.";
            return;
        }

        procesando = true;
        try {
            const fechaHoraIso = fechaHoraObj.toISOString();
            const res = await eventosApi.crear({
                titulo: tituloLimpio,
                descripcion: descripcionLimpia || null,
                deporte,
                fechaHora: fechaHoraIso,
                ubicacionTexto: ubicacionLimpia || "A confirmar",
                cupoMaximo: cupoNum,
                visibilidad,
                modoIngreso: visibilidad === "PUBLICO" ? modoIngreso : "LIBRE",
            });

            onNavigate("detalle-partido", { eventoId: res.data.id });
        } catch (err) {
            errorMsg = err.message;
        } finally {
            procesando = false;
        }
    }
</script>

<Navbar activePage="crear-partido" {onNavigate} />

<div class="pt-main">
    <main class="pt-content space-y-6">
        <PageHeader
            etiqueta="Nuevo Evento Deportivo"
            titulo="Crear Partido"
            descripcion="Configurá el deporte, horario y visibilidad. Luego podrás armar los equipos e invitar jugadores."
            textoBoton="Volver a Mis Partidos"
            iconoBoton="bi-arrow-left"
            claseBoton="btn-pt-outline btn-pt-sm"
            onAccion={() => onNavigate("partidos", { tab: "mios" })}
        />

        {#if errorMsg}
            <div class="pt-alert pt-alert-danger" role="alert">
                <div class="flex items-center gap-2">
                    <i
                        class="bi bi-exclamation-triangle-fill"
                        aria-hidden="true"
                    ></i>
                    <span>{errorMsg}</span>
                </div>
                <button
                    type="button"
                    onclick={() => (errorMsg = "")}
                    aria-label="Cerrar alerta de error"
                    class="bg-transparent border-0 text-red-800 cursor-pointer"
                >
                    <i class="bi bi-x-lg"></i>
                </button>
            </div>
        {/if}

        <section aria-label="Formulario para organizar partido">
            <form onsubmit={handleCrearEvento} class="pt-card p-6 space-y-5">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="md:col-span-2">
                        <div class="flex items-center justify-between mb-1.5">
                            <label
                                for="ev-titulo"
                                class="block font-semibold text-sm text-slate-700"
                            >
                                Título del Partido *
                            </label>
                            <span class="text-xs text-slate-500">
                                {titulo.length}/{LIMITES.tituloEvento.max}
                            </span>
                        </div>
                        <input
                            id="ev-titulo"
                            type="text"
                            bind:value={titulo}
                            required
                            minlength={LIMITES.tituloEvento.min}
                            maxlength={LIMITES.tituloEvento.max}
                            placeholder="Ej: Fútbol 5 de los jueves en El Monumental"
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div class="md:col-span-2">
                        <FiltroDeportes
                            titulo="Deporte y Modalidad *"
                            mostrarTodos={false}
                            enTarjeta={false}
                            mostrarCapacidades={true}
                            seleccionado={deporte}
                            cupoActual={cupoMaximo}
                            onSeleccionar={(dep) => (deporte = dep)}
                            onSeleccionarCupo={(cupo) => (cupoMaximo = cupo)}
                        />
                    </div>

                    <div>
                        <label
                            for="ev-cupo"
                            class="block font-semibold text-sm text-slate-700 mb-1.5"
                        >
                            Cupo total de jugadores *
                        </label>
                        <input
                            id="ev-cupo"
                            type="number"
                            min={LIMITES.cupoEvento.min}
                            max={LIMITES.cupoEvento.max}
                            bind:value={cupoMaximo}
                            required
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            for="ev-fecha"
                            class="block font-semibold text-sm text-slate-700 mb-1.5"
                        >
                            Fecha del Partido *
                        </label>
                        <input
                            id="ev-fecha"
                            type="date"
                            min={fechaMinima}
                            bind:value={fecha}
                            required
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            for="ev-hora"
                            class="block font-semibold text-sm text-slate-700 mb-1.5"
                        >
                            Hora de Inicio *
                        </label>
                        <input
                            id="ev-hora"
                            type="time"
                            min={horaMinima}
                            bind:value={hora}
                            required
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            for="ev-ubicacion"
                            class="block font-semibold text-sm text-slate-700 mb-1.5"
                        >
                            Lugar / Complejo (opcional)
                        </label>
                        <input
                            id="ev-ubicacion"
                            type="text"
                            maxlength={LIMITES.ubicacionEvento.max}
                            bind:value={ubicacionTexto}
                            placeholder="Ej: Complejo El Monumental (o a definir)"
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            for="ev-visibilidad"
                            class="block font-semibold text-sm text-slate-700 mb-1.5"
                        >
                            Visibilidad del Partido *
                        </label>
                        <select
                            id="ev-visibilidad"
                            bind:value={visibilidad}
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="PUBLICO">
                                Público (visible para la comunidad)
                            </option>
                            <option value="PRIVADO">
                                Privado (solo por invitación)
                            </option>
                        </select>
                    </div>

                    {#if visibilidad === "PUBLICO"}
                        <div>
                            <label
                                for="ev-ingreso"
                                class="block font-semibold text-sm text-slate-700 mb-1.5"
                            >
                                Modo de Ingreso
                            </label>
                            <select
                                id="ev-ingreso"
                                bind:value={modoIngreso}
                                class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="LIBRE">
                                    Ingreso libre (se suman directo)
                                </option>
                                <option value="CON_APROBACION">
                                    Con aprobación del organizador
                                </option>
                            </select>
                        </div>
                    {/if}

                    <div class="md:col-span-2">
                        <div class="flex items-center justify-between mb-1.5">
                            <label
                                for="ev-desc"
                                class="block font-semibold text-sm text-slate-700"
                            >
                                Notas / Descripción (opcional)
                            </label>
                            <span class="text-xs text-slate-500">
                                {descripcion.length}/{LIMITES.descripcionEvento
                                    .max}
                            </span>
                        </div>
                        <textarea
                            id="ev-desc"
                            rows="3"
                            maxlength={LIMITES.descripcionEvento.max}
                            bind:value={descripcion}
                            placeholder="Ej: Llevar camiseta clara y oscura, llegar 10 minutos antes..."
                            class="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>
                </div>

                <div
                    class="flex justify-end gap-3 pt-3 border-t border-slate-200"
                >
                    <button
                        type="button"
                        onclick={() => onNavigate("partidos", { tab: "mios" })}
                        class="btn-pt btn-pt-outline"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={procesando}
                        class="btn-pt btn-pt-success"
                    >
                        <i class="bi bi-check-circle-fill" aria-hidden="true"
                        ></i>
                        <span>
                            {procesando
                                ? "Creando partido..."
                                : "Crear Partido y Armar Equipos"}
                        </span>
                    </button>
                </div>
            </form>
        </section>
    </main>
</div>
