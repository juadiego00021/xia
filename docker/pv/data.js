// Despliegue local — todas las URLs apuntan a localhost.
// AVISO: BASEURL_AUTH apunta a :9081 pero ese servicio (auth)
// no está en los repos, así que el login NO va a funcionar.
export const BASEURL           = "http://localhost:9080";
export const BASEURL2          = "http://localhost:9080";
export const BASEURL_IMGS      = "http://localhost:9080/xia/img";
export const BASEURL_AUTH      = "http://localhost:9081";
export const BASEURL_PRODUCTS  = "http://localhost:9080/xia";
export const BASERUL_IMG       = "http://localhost:9080/xia/img"; // sic, así se importa
export const BASEURL_CARGAS    = "http://localhost:9080/xia";
export const BASEURL_ALMACENES = "http://localhost:9080/xia/v1";
export const BASEURL_SALE      = "http://localhost:9082";

export const dev = true;

// Tema
export const primaryColor   = "#17202A";
export const plightColor    = "#e6087f";
export const pdarkColor     = "#e6087f";
export const pcontrastText  = "#e6087f";

export const secondaryColor = "#01a0e1";
export const slightColor    = "#01a0e1";
export const sdarkColor     = "#01a0e1";
export const scontrastText  = "#fff";

export const config = {
  nombre: 'XIA',
  logo_url: '/main/dulceria-3.png',
};

export const ticket_data = {
  title: 'XIA PV',
  alm_loc: '',
  rfc: '',
  isLema: false,
  lema: '',
  isPie: false,
  pie: ''
};

// **comunes**
export const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*'
};

export const almventa    = "tienda";
export const almcontable = "venta";
export const almmerma    = "merma";

export const options_busqueda_producto = ['Codigo Barras', 'Descripcion', 'Codigo Sku'];

export const CART_ITEM = { id: 0, descripcion: "", cantidad: 1, precio: 10.00, total: 10.00 };

// Stubs para imports referenciados pero no definidos en el original:
export const LOGIN_USER   = 'LOGIN_USER';
export const DUMMY_CART   = [];
export const DUMMY_ITEMS  = [];
export const DUMMY_USER   = { id: 0, nombre: '' };
export const DUMMY_IMAGES = [];
