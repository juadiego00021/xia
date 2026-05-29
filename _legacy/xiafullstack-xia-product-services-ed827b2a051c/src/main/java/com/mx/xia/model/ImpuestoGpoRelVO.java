package com.mx.xia.model;

import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Generated;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Generated
public class ImpuestoGpoRelVO {

	

	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("idImpuestoGpo")
	private int idImpuestoGpo;
	
	@NotNull
	@JsonProperty("idImpuesto")
	private int idImpuesto;
	
	@NotNull
	@JsonProperty("flag")
	private int flag;
	
	

}
