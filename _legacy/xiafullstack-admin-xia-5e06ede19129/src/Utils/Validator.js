export  const validaAlpha = (e)=> {
    const re = /[0-9a-zA-Z]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaNumeros = (e)=> {
    const re = /[0-9]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaLetras = (e)=> {
    const re = /[a-zA-Z]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaFloats = (e)=> {
    const re = /^([0-9])*[.]?[0-9]*$/;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const valida2Decimales = (e)=> {
    const re =  /^[0-9]{2}$/;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }