package com.mx.xia.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.mx.xia.entity.AlmCargaProd;

public interface AlmCargaProdRepository extends JpaRepository<AlmCargaProd, Integer>{
	
	@Query("FROM AlmCargaProd A WHERE idCarga = :idCarga order by A.id DESC")
	List<AlmCargaProd> getDetalleCarga(@Param("idCarga") int idCarga);

}
