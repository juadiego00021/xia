package com.mx.xia.model.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.Generated;

@Data
@Generated
public class XiaAlmCargaResponse {
	
	@JsonProperty("status")
	private String status;
	
	@JsonProperty("idCarga")
	private int idCarga;
	
}
