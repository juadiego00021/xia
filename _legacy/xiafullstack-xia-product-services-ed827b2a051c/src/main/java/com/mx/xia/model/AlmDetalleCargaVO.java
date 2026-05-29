package com.mx.xia.model;

import java.util.Date;
import java.util.List;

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
public class AlmDetalleCargaVO {
	@NotNull
	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("idAlmOrigen")
	private int idAlmOrigen;
	@NotNull
	@JsonProperty("almOrigenDescripcion")
	private String almOrigenDescripcion;
	@NotNull
	@JsonProperty("idAlmDestino")
	private int idAlmDestino;
	@NotNull
	@JsonProperty("almDestino")
	private String almDestinoDescripcion;
	@NotNull
	@JsonProperty("fecha")
	private Date fecha;
	@NotNull
	@JsonProperty("status")
	private String status;
	@NotNull
	@JsonProperty("notas")
	private String notas;
	@NotNull
	@JsonProperty("user")
	private String user;
	@NotNull
	@JsonProperty("tipoCarga")
	private String tipoCarga;
	@NotNull
	@JsonProperty("codigo")
	private String codigo;
	@NotNull
	@JsonProperty("almDetalleVOs")
	private List<AlmDetalleVO> almDetalleVOs;
}
