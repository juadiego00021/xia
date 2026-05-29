package com.mx.xia.model.response;

import java.io.Serializable;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.mx.xia.model.ProdSalesVO;

import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaProdSalesListResponse implements Serializable {

	private static final long serialVersionUID = 1L;

	@JsonProperty("status")
	private String status;

	@JsonProperty("prodSalesVO")
	private List<ProdSalesVO> prodSalesVOs;
	
}
