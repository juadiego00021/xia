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
public class UserAlmacenVO {
	
	@NotNull
	@JsonProperty("id")
	private int id;
	@NotNull
	@JsonProperty("idAlmacen")
	private int idAlmacen;
	@NotNull
	@JsonProperty("idUser")
	private int idUser;
	@NotNull
	@JsonProperty("group")
	private int group;
	@NotNull
	@JsonProperty("typeAlm")
	private String typeAlm;
	@NotNull
	@JsonProperty("descriptionAlm")
	private String descriptionAlm;
	@NotNull
	@JsonProperty("location")
	private String location;
	
}
