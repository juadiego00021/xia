package com.mx.xia.model.response;

import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.Generated;


@Data
@Generated
public class XiaRemoveResponse implements Serializable{
	
	private static final long serialVersionUID = -8235155208083122068L;

	@JsonProperty("id")
	private Integer id;

	@JsonProperty("description")
	private String decription;

}
