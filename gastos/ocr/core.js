/* Une las dos mitades del lector y lo carga (con o sin SIMD según el equipo) */
(function () {
  var simd = false;
  try { simd = WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])); } catch (e) {}
  var p = simd ? 's' : 'n';
  function get(u) { var x = new XMLHttpRequest(); x.open('GET', u, false); x.send(null); if (x.status !== 200 && x.status !== 0) throw new Error('No se pudo cargar ' + u + ' (' + x.status + ')'); return x.responseText; }
  (0, eval)(get('core-' + p + '1.js') + get('core-' + p + '2.js'));
})();
