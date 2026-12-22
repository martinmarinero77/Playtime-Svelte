<script>
    let {
        cantidad = 4,
        variante = "partido",
        columnas = "grid-cols-1 md:grid-cols-2",
        etiqueta = "Cargando resultados...",
    } = $props();

    let items = $derived(Array.from({ length: cantidad }, (_, i) => i));
</script>

<div
    role="status"
    aria-busy="true"
    aria-label={etiqueta}
    class="grid {columnas} gap-4"
>
    <span class="sr-only">{etiqueta}</span>

    {#each items as idx (idx)}
        {#if variante === "equipo"}
            <!-- Imita TarjetaEquipo (header + datos + botón inferior) -->
            <div
                aria-hidden="true"
                class="pt-card overflow-hidden flex flex-col justify-between"
            >
                <div>
                    <div
                        class="p-4 border-b border-slate-200 flex items-center justify-between gap-3"
                    >
                        <div class="flex items-center gap-3 flex-1">
                            <div
                                class="pt-skeleton w-10 h-10 rounded-xl shrink-0"
                            ></div>
                            <div class="space-y-2 flex-1">
                                <div class="pt-skeleton h-4 w-2/3"></div>
                                <div class="pt-skeleton h-3 w-1/2"></div>
                            </div>
                        </div>
                        <div class="pt-skeleton h-7 w-28 rounded-full"></div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div class="pt-skeleton h-3.5 w-3/4"></div>
                        <div class="flex items-center justify-between">
                            <div class="pt-skeleton h-3.5 w-1/3"></div>
                            <div
                                class="pt-skeleton h-5 w-20 rounded-full"
                            ></div>
                        </div>
                    </div>
                </div>
                <div class="px-4 pb-4">
                    <div class="pt-skeleton h-10 w-full rounded-xl"></div>
                </div>
            </div>
        {:else if variante === "jugador"}
            <!-- Imita tarjeta de Jugador Disponible -->
            <div aria-hidden="true" class="pt-card p-5 space-y-4">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-center gap-3 flex-1">
                        <div
                            class="pt-skeleton w-10 h-10 rounded-full shrink-0"
                        ></div>
                        <div class="space-y-2 flex-1">
                            <div class="pt-skeleton h-4 w-1/2"></div>
                            <div class="pt-skeleton h-3 w-1/3"></div>
                        </div>
                    </div>
                    <div class="pt-skeleton h-6 w-20 rounded-full"></div>
                </div>
                <div class="space-y-2">
                    <div class="pt-skeleton h-3.5 w-4/5"></div>
                    <div class="pt-skeleton h-3.5 w-2/3"></div>
                    <div class="pt-skeleton h-3.5 w-1/2"></div>
                </div>
            </div>
        {:else if variante === "desafio"}
            <!-- Imita tarjeta de Desafío (VS) -->
            <div aria-hidden="true" class="pt-card p-5 space-y-3">
                <div class="flex items-center justify-between">
                    <div class="pt-skeleton h-6 w-20 rounded-full"></div>
                    <div class="pt-skeleton h-6 w-24 rounded-full"></div>
                </div>
                <div class="pt-skeleton h-16 w-full rounded-xl"></div>
                <div class="space-y-2">
                    <div class="pt-skeleton h-3.5 w-2/3"></div>
                    <div class="pt-skeleton h-3.5 w-1/2"></div>
                </div>
            </div>
        {:else}
            <!-- Variante por defecto: 'partido' (imita TarjetaPartido) -->
            <div
                aria-hidden="true"
                class="pt-card p-5 flex flex-col justify-between gap-4"
            >
                <div class="space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <div
                                class="pt-skeleton h-6 w-16 rounded-full"
                            ></div>
                            <div
                                class="pt-skeleton h-6 w-20 rounded-full"
                            ></div>
                        </div>
                        <div class="pt-skeleton h-6 w-16 rounded-full"></div>
                    </div>
                    <div class="pt-skeleton h-5 w-3/4"></div>
                    <div class="space-y-2 pt-1">
                        <div class="pt-skeleton h-3.5 w-2/3"></div>
                        <div class="pt-skeleton h-3.5 w-1/2"></div>
                        <div class="pt-skeleton h-3.5 w-3/5"></div>
                    </div>
                </div>
                <div class="pt-skeleton h-10 w-full rounded-xl"></div>
            </div>
        {/if}
    {/each}
</div>
