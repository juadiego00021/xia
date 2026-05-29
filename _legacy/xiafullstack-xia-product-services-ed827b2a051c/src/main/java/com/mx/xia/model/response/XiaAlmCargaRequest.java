package com.mx.xia.model.response;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.AlmCargaProdVO;
import com.mx.xia.model.AlmCargaVO;

import lombok.Data;
import lombok.Generated;


@Data
@Generated
public class XiaAlmCargaRequest {
	
	
	@SuppressWarnings("unused")
	private static final long serialVersionUID = 1L;

	@JsonProperty("almCargaVO")
	private AlmCargaVO almCargaVO;
	
	@JsonProperty("almCargaProds")
	private List<AlmCargaProdVO> almCargaProds;
	
}
