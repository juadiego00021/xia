package com.mx.xia.model.response;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.AlmDetalleCargaVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaAlmMovimientoResponse {
	
	private static final long serialVersionUID = 1L;

	@JsonProperty("status")
	private String status;

	@JsonProperty("movimientoAlmVOs")
	private List<AlmDetalleCargaVO> movimientoAlmVOs;

}
