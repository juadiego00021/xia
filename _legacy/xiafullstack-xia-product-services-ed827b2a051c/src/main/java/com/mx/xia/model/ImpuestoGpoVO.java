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
public class ImpuestoGpoVO {

	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("nombreGpo")
	private String nombreGpo;
	
	@NotNull
	@JsonProperty("descripcion")
	private String descripcion;
}
