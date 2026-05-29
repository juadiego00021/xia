package com.mx.xia.model.response;

import java.io.Serializable;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.LuFabricanteVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaFabricanteListResponse implements Serializable {

	private static final long serialVersionUID = 1L;

	@JsonProperty("description")
	private String description;

	@JsonProperty("LuFabricanteVO")
	private List<LuFabricanteVO> LuFabricanteVOs;
	
}
