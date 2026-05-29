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
public class ImpuestoProdGpoVO {

	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("idImpuestoGpoRel")
	private int idImpuestoGpoRel;
	
	@NotNull
	@JsonProperty("idProd")
	private int idProd;

}
