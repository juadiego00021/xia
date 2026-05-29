// Despliegue local — todas las URLs apuntan a localhost.
// AVISO: BASEURL_AUTH / BASEURL_USUARIOS apuntan a :9081 pero ese
// servicio (auth) no está en los repos, así que el login NO va a funcionar.
export const BASEURL            = "http://localhost:9080/xia";
export const BASEURL_AUTH       = "http://localhost:9081";
export const BASEURL_ALMACENES  = "http://localhost:9080/xia/v1";
export const BASEURL_PRODUCTOS  = "http://localhost:9080/xia";
export const BASEURL_USUARIOS   = "http://localhost:9081";
export const BASEURL_IMG        = "http://localhost:9080/xia/img";
export const BASEURL_CARGAS     = "http://localhost:9080/xia";
export const BASEURL_SELLING_POINT = "http://localhost:3002";
export const BASEURL_SALE       = "http://localhost:9082"; // micro transaccional (no existe aún)

export const dev = true;

// Tema (de la variante "beubelle dev" del original)
export const primaryColor   = "#17202A";
export const plightColor    = "#F1948A";
export const pdarkColor     = "#F1948A";
export const pcontrastText  = "#D35400";

export const secondaryColor = "#A569BD";
export const slightColor    = "#C7A1D6";
export const sdarkColor     = "#7C4F8E";
export const scontrastText  = "#fff";

export const config = {
  nombre: 'XIA',
  logo_url: '/logo2.png',
};

// **comunes**
export const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*'
}

export const headersxls = {
  'Content-Type': 'application/vnd.ms.excel',
  'Access-Control-Allow-Origin': '*'
}

export const headerspdf = {
  'Content-Type': 'application/pdf',
  'Access-Control-Allow-Origin': '*'
}

export const headersimg = {
  "Content-Type": "multipart/form-data",
  'Access-Control-Allow-Origin': '*'
}

export const tipo_impuestos = [
  { clave: 'IVA',  valor: 'IVA' },
  { clave: 'IEPS', valor: 'IEPS' },
  { clave: 'OTRA', valor: 'OTRA' }
];

export const options_busqueda_producto  = ['Descripcion', 'Codigo Barras', 'Codigo Sku'];
export const options_busqueda_producto2 = ['producDesccorta', 'producCodbarras', 'producCodigo'];

export const titles_almacenes = ['Id', 'Nombre', 'Tipo', 'Estatus', 'Direccion', 'Ver', 'Editar', 'Eliminar'];

export const LOGIN_USER = 'LOGIN_USER';
