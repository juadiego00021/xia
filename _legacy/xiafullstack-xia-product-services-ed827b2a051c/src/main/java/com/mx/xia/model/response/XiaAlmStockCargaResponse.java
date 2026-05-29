package com.mx.xia.model.response;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.StockAlmVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaAlmStockCargaResponse {
	
	private static final long serialVersionUID = 1L;

	@JsonProperty("status")
	private String status;

	@JsonProperty("detalleCargaVOs")
	private List<StockAlmVO> detalleCargaVOs;

}
