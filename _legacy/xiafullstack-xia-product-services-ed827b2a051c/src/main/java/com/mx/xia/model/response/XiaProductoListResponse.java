package com.mx.xia.model.response;

import java.io.Serializable;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.LuProductoVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaProductoListResponse implements Serializable {

	private static final long serialVersionUID = 1L;

	@JsonProperty("description")
	private String description;

	@JsonProperty("LuProductoVOs")
	private List<LuProductoVO> luProductoVOs;
	
}
