package com.mx.xia.repository;

import java.util.Date;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import com.mx.xia.entity.AlmCarga;

public interface AlmCargaRepository extends JpaRepository<AlmCarga, Integer>{
	
	@Query("FROM AlmCarga A WHERE almOrigen = :idAlm order by A.id DESC")
	List<AlmCarga> getMovientosAlm(@Param("idAlm") int idAlm);

	@Query("FROM AlmCarga A WHERE almOrigen = :idAlm and fechaCarga BETWEEN :date1 AND :date2  order by A.id DESC")
	List<AlmCarga> getMovientosAlmXDate(@Param("idAlm") int idAlm,@Param("date1") Date date1, @Param("date2") Date date2);
	
	@Modifying
	@Query("UPDATE AlmCarga A set A.statusCarga = :status where A.id = :idCarga")
	@Transactional
	Integer updateAlmCargaStatus(@Param("idCarga") int idCarga, @Param("status") String status);
	
}
