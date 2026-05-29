package com.mx.xia.model;

import java.util.Date;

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
public class AlmCargaVO {
	
	@JsonProperty("id")
	private int id;
	
	@NotNull
	@JsonProperty("almOrigen")
	private int almOrigen;
	
	@NotNull
	@JsonProperty("almDestino")
	private int almDestino;
	
	@NotNull
	@JsonProperty("fechaCarga")
	private Date fechaCarga;
	
	@NotNull
	@JsonProperty("statusCarga")
	private String statusCarga;
	
	@NotNull
	@JsonProperty("notas")
	private String notas;
	
	@NotNull
	@JsonProperty("user")
	private String user;
	
	@NotNull
	@JsonProperty("idCarga")
	private int idCarga;
	
	@NotNull
	@JsonProperty("tipoCarga")
	private String tipoCarga;
	@NotNull
	@JsonProperty("codigo")
	private String codigo;
	
}
