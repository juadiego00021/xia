package com.mx.xia.model.response;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.LuFabricanteVO;
import com.mx.xia.model.LuImagenVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaListImageResponse {

	@JsonProperty("count")
	private Integer count;

	@JsonProperty("luImagenVO")
	private List<LuImagenVO> luImagenVO;

}
