package com.mx.xia.model.response;


import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.LuSubUnidadVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaSubUnidadResponse implements Serializable{
	
	private static final long serialVersionUID = -8235155208083122068L;

	@JsonProperty("id")
	private Integer id;

	@JsonProperty("luSubUnidadVO")
	private LuSubUnidadVO luSubUnidadVO;

}
