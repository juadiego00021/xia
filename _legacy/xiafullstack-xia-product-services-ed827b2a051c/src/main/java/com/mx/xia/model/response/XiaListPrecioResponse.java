package com.mx.xia.model.response;


import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.ListaPrecioVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaListPrecioResponse implements Serializable{
	
	private static final long serialVersionUID = -8235155208083122068L;

	@JsonProperty("idListaPrecio")
	private Integer idListaPrecio;

	@JsonProperty("listaPrecioVO")
	private ListaPrecioVO listaPrecioVO;

}
