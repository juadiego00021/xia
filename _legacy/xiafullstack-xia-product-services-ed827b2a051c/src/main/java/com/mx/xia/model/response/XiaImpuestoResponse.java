package com.mx.xia.model.response;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.DesImpuestoGpoRelVO;
import com.mx.xia.model.ImpuestoGpoVO;
import com.mx.xia.model.ImpuestoVO;


import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaImpuestoResponse {
	
	
	private static final long serialVersionUID = -8235155208083122068L;

	@JsonProperty("impuestoVO")
	private ImpuestoVO impuestoVO;
	
	@JsonProperty("impuesto")
	private List<DesImpuestoGpoRelVO> impuesto;
	
	@JsonProperty("status")
	private String status;
	
	@JsonProperty("impuestoVOs")
	private List<ImpuestoVO> impuestoVOs;

	@JsonProperty("impuestoGpoVOs")
	private List<ImpuestoGpoVO> impuestoGpoVOs;
	
}
