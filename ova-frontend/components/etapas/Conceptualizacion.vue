<!-- components/etapas/Conceptualizacion.vue -->
<template>
  <div class="conc-wrapper">
    <div class="conc-header">
      <div class="conc-badge" :style="{background:tema.badgeBg,color:tema.badgeColor}">
        <i class="bi bi-lightbulb-fill me-2"></i>Conceptualización
      </div>
      <h1 class="conc-title">{{ tema.titulo }}</h1>
      <p class="conc-subtitle">{{ tema.subtitulo }}</p>
    </div>

    <div class="conc-cards">

      <!-- ══ E3: Selección de Atributos Relevantes ══ -->
      <template v-if="elemId === 3">
        <div class="cc animate-card" style="border-left-color:#0d9488">
          <div class="cc-head"><div class="cc-icon" style="background:#ccfbf1;color:#0d9488"><i class="bi bi-funnel"></i></div><h2 class="cc-title">¿Qué es un atributo relevante?</h2></div>
          <p class="cc-text">Un <strong>atributo relevante</strong> es una columna que tiene relación real con lo que quieres predecir. Si existe una conexión lógica entre esa columna y la variable objetivo, es relevante. Si no hay ninguna relación, es <em>ruido</em> que puede perjudicar al modelo.</p>
          <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=600&q=80" alt="Datos y filtrado" class="cc-img" loading="lazy"/>
        </div>

        <div class="cc animate-card" style="border-left-color:#198754">
          <div class="cc-head"><div class="cc-icon" style="background:#d1e7dd;color:#198754"><i class="bi bi-check2-circle"></i></div><h2 class="cc-title">Relevantes vs. Irrelevantes</h2></div>
          <p class="cc-text">Los atributos relevantes tienen conexión lógica con el objetivo. Los irrelevantes no aportan al modelo y pueden perjudicarlo.</p>
          <div class="conc-comparison">
            <div class="conc-compare-col" style="background:#d1e7dd;border:1.5px solid #a3cfbb">
              <div class="cc-compare-hdr" style="color:#0a3622">✅ RELEVANTES</div>
              <ul class="cc-list">
                <li>horas_estudio</li><li>nota_anterior</li><li>asistencia</li>
              </ul>
            </div>
            <div class="conc-compare-arrow"><i class="bi bi-arrow-left-right"></i></div>
            <div class="conc-compare-col" style="background:#f8d7da;border:1.5px solid #f1aeb5">
              <div class="cc-compare-hdr" style="color:#58151c">❌ IRRELEVANTES</div>
              <ul class="cc-list">
                <li>nombre</li><li>código</li><li>color_favorito</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="cc animate-card" style="border-left-color:#0d6efd">
          <div class="cc-head"><div class="cc-icon" style="background:#e7f1ff;color:#0d6efd"><i class="bi bi-graph-up-arrow"></i></div><h2 class="cc-title">¿Por qué importa seleccionar bien?</h2></div>
          <p class="cc-text">Incluir atributos irrelevantes tiene consecuencias: el modelo aprende <strong>patrones falsos</strong>, las predicciones se vuelven menos precisas, y el árbol de decisión se vuelve más complicado de interpretar. <em>Menos columnas bien elegidas es mejor que muchas sin criterio.</em></p>
          <img src="https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&q=80" alt="Gráfica de precisión" class="cc-img" loading="lazy"/>
        </div>

        <div class="cc animate-card" style="border-left-color:#fd7e14">
          <div class="cc-head"><div class="cc-icon" style="background:#fff3cd;color:#fd7e14"><i class="bi bi-sliders"></i></div><h2 class="cc-title">¿Cómo se hace en Orange?</h2></div>
          <p class="cc-text">En Orange Data Mining existe el widget <strong>"Select Columns"</strong> que permite arrastrar columnas entre tres zonas. Así controlas exactamente qué información recibe el árbol.</p>
          <div class="orange-zones">
            <div class="orange-zone" style="border-color:#0d6efd;background:#e7f1ff">
              <div class="oz-title" style="color:#0d6efd"><i class="bi bi-input-cursor-text me-1"></i>Features</div>
              <div class="oz-chip">edad, ingresos</div>
              <div class="oz-desc">Atributos que usará el modelo</div>
            </div>
            <div class="orange-zone" style="border-color:#6f42c1;background:#f3e9ff">
              <div class="oz-title" style="color:#6f42c1"><i class="bi bi-bullseye me-1"></i>Target</div>
              <div class="oz-chip">comprará</div>
              <div class="oz-desc">La variable objetivo</div>
            </div>
            <div class="orange-zone" style="border-color:#6c757d;background:#f8f9fa">
              <div class="oz-title" style="color:#6c757d"><i class="bi bi-eye-slash me-1"></i>Ignored</div>
              <div class="oz-chip">nombre, código</div>
              <div class="oz-desc">Columnas ignoradas</div>
            </div>
          </div>
        </div>
      </template>

      <!-- ══ E2: Variable Objetivo ══ -->
      <template v-else-if="elemId === 2">
        <div class="cc animate-card" style="border-left-color:#6f42c1">
          <div class="cc-head"><div class="cc-icon" style="background:#f3e9ff;color:#6f42c1"><i class="bi bi-bullseye"></i></div><h2 class="cc-title">¿Qué es la variable objetivo?</h2></div>
          <p class="cc-text">La <strong>variable objetivo</strong> es la columna que quieres predecir. También se llama <em>variable dependiente</em> o <em>etiqueta</em>. Es la "respuesta" que el árbol de decisión intenta dar. Todas las demás columnas son pistas que el modelo usa para llegar a esa respuesta.</p>
          <div class="conc-table-demo"><div class="conc-table-scroll"><table class="conc-demo-table"><thead><tr><th>edad</th><th>peso_kg</th><th>nivel_glucosa</th><th class="conc-th-target">🎯 tiene_diabetes</th></tr></thead><tbody><tr><td>45</td><td>82</td><td>120</td><td class="conc-td-target">Sí</td></tr><tr><td>30</td><td>65</td><td>90</td><td class="conc-td-target">No</td></tr></tbody></table></div><p class="cc-caption"><i class="bi bi-arrow-up-circle-fill me-1" style="color:#6f42c1"></i>La columna <strong>tiene_diabetes</strong> es la variable objetivo.</p></div>
          <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" alt="Datos" class="cc-img" loading="lazy"/>
        </div>
        <div class="cc animate-card" style="border-left-color:#ffc107">
          <div class="cc-head"><div class="cc-icon" style="background:#fff8e1;color:#d39e00"><i class="bi bi-lightbulb"></i></div><h2 class="cc-title">Ejemplos reales</h2></div>
          <p class="cc-text">La variable objetivo cambia según el problema que quieres resolver:</p>
          <div class="conc-examples">
            <div v-for="ej in ejemplosE2" :key="ej.id" class="conc-example-row">
              <div class="conc-example-problem"><i class="bi bi-question-circle-fill me-2" style="color:#ffc107"></i>{{ ej.problema }}</div>
              <div class="conc-example-arrow"><i class="bi bi-arrow-right"></i></div>
              <div class="conc-example-target"><i class="bi bi-bullseye me-2" style="color:#6f42c1"></i><span>Variable objetivo: <strong>{{ ej.target }}</strong></span></div>
            </div>
          </div>
        </div>
        <div class="cc animate-card" style="border-left-color:#198754">
          <div class="cc-head"><div class="cc-icon" style="background:#d1e7dd;color:#198754"><i class="bi bi-flag"></i></div><h2 class="cc-title">¿Cómo se diferencia en Orange?</h2></div>
          <p class="cc-text">En Orange Data Mining la variable objetivo aparece con un ícono especial en forma de diamante <strong>🔷</strong>. Orange la llama <em>"target"</em> o <em>"class"</em>.</p>
          <div class="conc-orange-demo"><div class="conc-orange-col"><i class="bi bi-grid-3x3-gap-fill me-2 text-muted"></i><span class="text-muted">edad</span></div><div class="conc-orange-col"><i class="bi bi-grid-3x3-gap-fill me-2 text-muted"></i><span class="text-muted">peso_kg</span></div><div class="conc-orange-col conc-orange-col--target"><span class="me-1">🔷</span><strong>tiene_diabetes</strong><span class="conc-orange-badge">target</span></div></div>
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" alt="Dashboard" class="cc-img" loading="lazy"/>
        </div>
        <div class="cc animate-card" style="border-left-color:#0d6efd">
          <div class="cc-head"><div class="cc-icon" style="background:#e7f1ff;color:#0d6efd"><i class="bi bi-diagram-2"></i></div><h2 class="cc-title">Variable objetivo vs. atributos</h2></div>
          <p class="cc-text"><strong>Regla fácil:</strong> si puedes medirlo <em>antes</em> de saber el resultado → es un atributo. Si es el resultado que buscas → es la variable objetivo.</p>
          <div class="conc-comparison"><div class="conc-compare-col" style="background:#e7f1ff;border:1.5px solid #b6d4fe"><div class="cc-compare-hdr" style="color:#0d6efd">📥 ATRIBUTOS (entrada)</div><ul class="cc-list"><li>edad_paciente</li><li>nivel_glucosa</li><li>presión_arterial</li></ul></div><div class="conc-compare-arrow"><i class="bi bi-arrow-right-short"></i></div><div class="conc-compare-col" style="background:#f3e9ff;border:1.5px solid #c4b5fd"><div class="cc-compare-hdr" style="color:#6f42c1">📤 OBJETIVO (salida)</div><ul class="cc-list"><li>tiene_diabetes</li><li>necesita_apoyo</li><li>canceló_servicio</li></ul></div></div>
        </div>
      </template>

      <!-- ══ E1: Tipos de Atributos ══ -->
      <template v-else>
        <div class="cc animate-card" style="border-left-color:#0d6efd">
          <div class="cc-head"><div class="cc-icon" style="background:#e7f1ff;color:#0d6efd"><i class="bi bi-123"></i></div><h2 class="cc-title">Atributos Numéricos</h2></div>
          <p class="cc-text">Los <strong>atributos numéricos</strong> son valores que representan cantidades medibles. Se pueden sumar, promediar y comparar. En Orange aparecen con un ícono de número.</p>
          <div class="cc-chips"><span class="cc-chip" style="background:#dbeafe;color:#1d4ed8" v-for="e in ['Edad: 25','Temperatura: 36.5°','Precio: $150','Nota: 8.7']" :key="e">{{ e }}</span></div>
        </div>
        <div class="cc animate-card" style="border-left-color:#fd7e14">
          <div class="cc-head"><div class="cc-icon" style="background:#fff4e6;color:#fd7e14"><i class="bi bi-tag-fill"></i></div><h2 class="cc-title">Atributos Categóricos</h2></div>
          <p class="cc-text">Los <strong>atributos categóricos</strong> representan grupos o categorías. No se pueden sumar porque son etiquetas, no cantidades. En Orange aparecen con ícono de letra C.</p>
          <div class="cc-chips"><span class="cc-chip" style="background:#ffe8d6;color:#c05621" v-for="e in ['Color: Rojo','Ciudad: Bogotá','Género: F','Estado: Activo']" :key="e">{{ e }}</span></div>
        </div>
        <div class="cc animate-card" style="border-left-color:#198754">
          <div class="cc-head"><div class="cc-icon" style="background:#d1e7dd;color:#198754"><i class="bi bi-table"></i></div><h2 class="cc-title">¿Cómo los identifico?</h2></div>
          <div class="conc-table-demo"><div class="conc-table-scroll"><table class="conc-demo-table"><thead><tr><th>Atributo</th><th>Valor ejemplo</th><th>Tipo</th></tr></thead><tbody><tr v-for="r in tablaE1" :key="r.attr"><td>{{ r.attr }}</td><td>{{ r.val }}</td><td><span class="cc-chip" :style="r.tipo==='Numérico'?'background:#dbeafe;color:#1d4ed8':'background:#ffe8d6;color:#c05621'" style="font-size:.75rem;padding:2px 10px">{{ r.tipo }}</span></td></tr></tbody></table></div></div>
        </div>
        <div class="cc animate-card" style="border-left-color:#6f42c1">
          <div class="cc-head"><div class="cc-icon" style="background:#f3e9ff;color:#6f42c1"><i class="bi bi-diagram-3-fill"></i></div><h2 class="cc-title">Importancia en Orange</h2></div>
          <p class="cc-text">En Orange Data Mining es <strong>fundamental</strong> que cada columna tenga el tipo correcto. Un atributo mal tipificado puede afectar la calidad del árbol de decisión. Orange detecta automáticamente los tipos, pero siempre debes verificar.</p>
        </div>
      </template>
    </div>

    <div class="conc-footer">
      <button class="conc-btn" id="btn-ir-aplicacion" :disabled="guardando" @click="irAplicacion">
        <i class="bi bi-check-circle-fill me-2"></i>
        <span v-if="!guardando">Entendido, ir a Aplicación</span>
        <span v-else>Guardando...</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{ (e:'completar', p:{puntaje:number;respuestas:any[];completado:boolean}):void }>()
const route = useRoute()
const progressStore = useProgressStore()
const guardando = ref(false)
const elemId = computed(() => Number(route.params.elemId))

const temas: Record<number,{badgeBg:string;badgeColor:string;titulo:string;subtitulo:string}> = {
  1:{badgeBg:'#e7f1ff',badgeColor:'#0d6efd',titulo:'Tipos de Atributos en Orange Data Mining',subtitulo:'Aprende a identificar y clasificar los tipos de datos en un dataset.'},
  2:{badgeBg:'#f3e9ff',badgeColor:'#6f42c1',titulo:'Variable Objetivo en Orange Data Mining',subtitulo:'Comprende qué es la variable objetivo, cómo se identifica y por qué es clave.'},
  3:{badgeBg:'#ccfbf1',badgeColor:'#0d9488',titulo:'Selección de Atributos Relevantes',subtitulo:'Aprende a identificar qué columnas aportan valor real a tu modelo predictivo.'},
}
const tema = computed(() => temas[elemId.value] || temas[1])

const ejemplosE2 = [{id:1,problema:'Predecir si un cliente comprará',target:'compró (sí/no)'},{id:2,problema:'Predecir la nota de un estudiante',target:'nota_final'},{id:3,problema:'Predecir si un paciente está enfermo',target:'diagnóstico'}]
const tablaE1 = [{attr:'edad',val:'25',tipo:'Numérico'},{attr:'ciudad',val:'Bogotá',tipo:'Categórico'},{attr:'salario',val:'2500000',tipo:'Numérico'},{attr:'estado_civil',val:'Soltero',tipo:'Categórico'},{attr:'horas_trabajo',val:'40',tipo:'Numérico'}]

async function irAplicacion() {
  guardando.value = true
  try {
    const id=Number(route.params.id), eid=Number(route.params.elemId)
    await progressStore.guardarProgreso({competencia:id,elemento:eid,etapa:'conceptualizacion',completado:true,puntaje:100,respuestas:[]})
    emit('completar',{puntaje:100,respuestas:[],completado:true})
    navigateTo(`/competencia/${id}/elemento/${eid}/aplicacion`)
  } catch(e){console.error(e)} finally{guardando.value=false}
}
</script>

<style scoped>
.conc-wrapper{max-width:820px;margin:0 auto;padding-bottom:48px}
.conc-header{text-align:center;margin-bottom:40px}
.conc-badge{display:inline-flex;align-items:center;padding:6px 18px;border-radius:50px;font-size:.78rem;font-weight:700;margin-bottom:14px}
.conc-title{font-size:1.65rem;font-weight:800;color:#1a202c;margin-bottom:10px;line-height:1.3}
.conc-subtitle{color:#6c757d;font-size:.95rem;max-width:580px;margin:0 auto}
.conc-cards{display:flex;flex-direction:column;gap:24px;margin-bottom:40px}
.cc{background:white;border-radius:18px;border:1px solid #e9ecef;border-left-width:5px;padding:28px;box-shadow:0 4px 20px rgba(0,0,0,.06);transition:box-shadow .3s,transform .3s}
.cc:hover{box-shadow:0 8px 32px rgba(0,0,0,.1);transform:translateY(-2px)}
.animate-card{opacity:0;transform:translateY(24px);animation:cardAppear .6s cubic-bezier(.4,0,.2,1) forwards}
.animate-card:nth-child(1){animation-delay:.1s}.animate-card:nth-child(2){animation-delay:.25s}.animate-card:nth-child(3){animation-delay:.4s}.animate-card:nth-child(4){animation-delay:.55s}
@keyframes cardAppear{to{opacity:1;transform:translateY(0)}}
.cc-head{display:flex;align-items:center;gap:16px;margin-bottom:16px}
.cc-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex-shrink:0}
.cc-title{font-size:1.1rem;font-weight:700;color:#1a202c;margin:0}
.cc-text{color:#495057;line-height:1.7;font-size:.95rem;margin-bottom:16px}
.cc-img{width:100%;border-radius:14px;box-shadow:0 4px 20px rgba(0,0,0,.1);object-fit:cover;height:180px;margin-top:8px}
.cc-chips{display:flex;flex-wrap:wrap;gap:8px}
.cc-chip{padding:6px 14px;border-radius:50px;font-size:.82rem;font-weight:600}
.cc-caption{font-size:.82rem;color:#6c757d;margin-top:8px;margin-bottom:0}
.cc-compare-hdr{font-size:.78rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;margin-bottom:12px}
.cc-list{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px}
.cc-list li{font-size:.88rem;font-weight:500;color:#1a202c;padding:4px 0;border-bottom:1px solid rgba(0,0,0,.06)}

/* Orange widget zones E3 */
.orange-zones{display:flex;gap:12px;flex-wrap:wrap;margin-top:12px}
.orange-zone{flex:1;min-width:140px;border:2px solid;border-radius:12px;padding:14px}
.oz-title{font-size:.78rem;font-weight:800;text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px}
.oz-chip{background:rgba(0,0,0,.07);border-radius:6px;padding:4px 10px;font-size:.8rem;font-weight:600;margin-bottom:6px;display:inline-block}
.oz-desc{font-size:.75rem;color:#6c757d}

/* Shared comparison */
.conc-comparison{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.conc-compare-col{flex:1;min-width:180px;border-radius:14px;padding:16px}
.conc-compare-arrow{font-size:1.8rem;color:#6c757d;flex-shrink:0}
.conc-examples{display:flex;flex-direction:column;gap:10px}
.conc-example-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;background:#f8f9fa;border-radius:10px;padding:12px 14px;border:1px solid #e9ecef}
.conc-example-problem,.conc-example-target{flex:1;min-width:180px;font-size:.88rem;color:#495057}
.conc-example-target{color:#6f42c1;display:flex;align-items:center}
.conc-example-arrow{color:#6c757d;font-size:1.2rem}
.conc-orange-demo{display:flex;flex-wrap:wrap;gap:8px;background:#1e293b;border-radius:10px;padding:14px;margin-bottom:12px;align-items:center}
.conc-orange-col{display:flex;align-items:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:7px 12px;color:rgba(255,255,255,.6);font-size:.85rem}
.conc-orange-col--target{background:rgba(111,66,193,.3)!important;border-color:#6f42c1!important;color:#d8b4fe!important}
.conc-orange-badge{background:#6f42c1;color:white;padding:2px 8px;border-radius:4px;font-size:.72rem;font-weight:700;margin-left:8px}
.conc-table-demo{margin-bottom:14px}.conc-table-scroll{overflow-x:auto;border-radius:10px}
.conc-demo-table{width:100%;border-collapse:collapse;font-size:.88rem;min-width:320px}
.conc-demo-table th,.conc-demo-table td{padding:9px 14px;border:1px solid #e9ecef;text-align:left}
.conc-demo-table thead{background:#f8f9fa}.conc-demo-table th{font-weight:700;color:#495057}
.conc-th-target{background:#f3e9ff!important;color:#6f42c1!important;font-weight:800!important}
.conc-td-target{background:#faf5ff;color:#6f42c1;font-weight:700}

.conc-footer{text-align:center}
.conc-btn{background:linear-gradient(135deg,#0d9488,#0a7a70);color:white;border:none;padding:15px 40px;border-radius:14px;font-size:1rem;font-weight:700;cursor:pointer;transition:all .25s;box-shadow:0 6px 20px rgba(13,148,136,.35);display:inline-flex;align-items:center}
.conc-btn:hover:not(:disabled){transform:translateY(-3px);box-shadow:0 10px 28px rgba(13,148,136,.45)}
.conc-btn:disabled{opacity:.5;cursor:not-allowed}
</style>
